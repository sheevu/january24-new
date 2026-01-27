
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import type { Personality } from '../types';
import { getSystemInstruction } from './systemInstruction';

export const sendTextToGemini = async (prompt: string, personality: Personality): Promise<string> => {
  try {
    const clientKey = import.meta.env.VITE_API_KEY;
    if (clientKey) {
      const ai = new GoogleGenAI({ apiKey: clientKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: {
          systemInstruction: getSystemInstruction(personality),
        },
      });
      return response.text || 'Maaf kijiye, humari team abhi connect nahi kar pa rahi hai. Kripya thodi der mein koshish karein.';
    }

    const response = await fetch('/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, personality }),
    });
    if (!response.ok) {
      const errorPayload = await response.json().catch(() => ({}));
      console.error('Gemini API error:', errorPayload);
      return 'Technical issue detected. LEEILA AI is working on it.';
    }
    const data = await response.json();
    return data.text || 'Maaf kijiye, humari team abhi connect nahi kar pa rahi hai. Kripya thodi der mein koshish karein.';
  } catch (error) {
    console.error('Gemini API error:', error);
    return 'Technical issue detected. LEEILA AI is working on it.';
  }
};

// --- Live API (Voice) Implementation ---

function encode(bytes: Uint8Array): string {
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary);
}

function decode(base64: string): Uint8Array {
    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
    return bytes;
}

async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
    return buffer;
}

export const connectToLiveAgent = async (
    stream: MediaStream,
    onTranscriptionUpdate: (text: string, isFinal: boolean) => void,
    onModelResponse: (text: string) => void,
    onTurnComplete: () => void,
    personality: Personality,
) => {
    const apiKey = import.meta.env.VITE_API_KEY;
    if (!apiKey) {
        throw new Error('Missing VITE_API_KEY for live audio.');
    }
    const ai = new GoogleGenAI({ apiKey });
    let nextStartTime = 0;
    const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const outputNode = outputAudioContext.createGain();
    outputNode.connect(outputAudioContext.destination);
    const sources = new Set<AudioBufferSourceNode>();

    const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
            onopen: async () => {
                const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
                const source = inputAudioContext.createMediaStreamSource(stream);
                const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
                scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
                    const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                    const int16 = new Int16Array(inputData.length);
                    for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
                    const pcmBlob = { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };
                    sessionPromise.then((session) => session.sendRealtimeInput({ media: pcmBlob }));
                };
                source.connect(scriptProcessor);
                scriptProcessor.connect(inputAudioContext.destination);
            },
            onmessage: async (message: LiveServerMessage) => {
                const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
                if (base64Audio) {
                    nextStartTime = Math.max(nextStartTime, outputAudioContext.currentTime);
                    const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContext, 24000, 1);
                    const source = outputAudioContext.createBufferSource();
                    source.buffer = audioBuffer;
                    source.connect(outputNode);
                    source.addEventListener('ended', () => sources.delete(source));
                    source.start(nextStartTime);
                    nextStartTime += audioBuffer.duration;
                    sources.add(source);
                }
                if (message.serverContent?.outputTranscription) onModelResponse(message.serverContent.outputTranscription.text);
                if (message.serverContent?.inputTranscription) onTranscriptionUpdate(message.serverContent.inputTranscription.text, message.serverContent.inputTranscription.isFinal ?? false);
                if (message.serverContent?.turnComplete) onTurnComplete();
                if (message.serverContent?.interrupted) {
                    for (const source of sources.values()) { try { source.stop(); } catch(e) {} sources.delete(source); }
                    nextStartTime = 0;
                }
            },
            onerror: (e) => console.error('Live session error:', e),
            onclose: (e) => console.log('Live session closed:', e),
        },
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: { 
                voiceConfig: { 
                    prebuiltVoiceConfig: { 
                        voiceName: 'Zephyr' // Upgraded to Zephyr for high-performance sophisticated tone
                    } 
                } 
            },
            systemInstruction: getSystemInstruction(personality),
            inputAudioTranscription: {},
            outputAudioTranscription: {},
        },
    });
    return sessionPromise;
};
