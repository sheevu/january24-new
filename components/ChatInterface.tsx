
import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { Message, Personality, WidgetTrigger } from '../types';
import { sendTextToGemini, connectToLiveAgent } from '../services/geminiService';
import { UserIcon } from './icons/UserIcon';
import { VgiIcon } from './icons/VgiIcon';
import { MicrophoneIcon } from './icons/MicrophoneIcon';
import { SendIcon } from './icons/SendIcon';
import { StopIcon } from './icons/StopIcon';
import ProductCard from './ProductCard';

type LiveSession = {
    sendRealtimeInput: (input: { media: { data: string; mimeType: string; }; }) => void;
    close: () => void;
};

interface ChatInterfaceProps {
    personality: Personality;
    onAddToCart?: (item: string) => void;
    onWidgetTrigger?: (triggers: WidgetTrigger[]) => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ personality, onAddToCart, onWidgetTrigger }) => {
    const [messages, setMessages] = useState<Message[]>([
        { 
            id: '1', 
            role: 'model', 
            text: "Namaste! 🙏\n\nMain LEEILA AI hoon, Sudarshan AI Labs ki official Customer Growth, Support & Sales Intelligence Agent. Main aapki business growth mein step-by-step madad karungi. Aaj aapko kis cheez mein support chahiye? Aap chahein toh mujhse bol kar bhi baat kar sakte hain." 
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [processingStage, setProcessingStage] = useState<string | null>(null);
    
    const sessionRef = useRef<LiveSession | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const mediaStreamRef = useRef<MediaStream | null>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const visualizerFrameRef = useRef<number | null>(null);
    const [micVolume, setMicVolume] = useState(0);

    const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    useEffect(() => scrollToBottom(), [messages]);

    const extractWidgetTriggers = (text: string) => {
        const triggers = new Set<WidgetTrigger>();
        const tagMatches = text.match(/\[WIDGET:(ROI|STORIES|LEAD|PACKAGES)\]/g) || [];
        for (const tag of tagMatches) {
            if (tag.includes('ROI')) triggers.add('roi');
            if (tag.includes('STORIES')) triggers.add('stories');
            if (tag.includes('LEAD')) triggers.add('lead');
            if (tag.includes('PACKAGES')) triggers.add('packages');
        }
        const cleanText = text.replace(/\[WIDGET:(ROI|STORIES|LEAD|PACKAGES)\]/g, '').trim();
        return { cleanText, triggers: Array.from(triggers) };
    };

    const parseMessage = (text: string) => {
        const cardMatch = text.match(/\[CARD:(STARTER|GROWTH|ENTERPRISE|CORE|CONNECT)\]/);
        const withoutCards = text.replace(/\[CARD:.*?\]/g, '');
        const { cleanText } = extractWidgetTriggers(withoutCards);
        return { cleanText, card: cardMatch ? cardMatch[1] : null };
    };

    const detectTriggerFromUserText = (text: string) => {
        const triggers = new Set<WidgetTrigger>();
        const lower = text.toLowerCase();
        if (lower.includes('compare')) triggers.add('packages');
        if (lower.includes('saving') || lower.includes('savings')) triggers.add('roi');
        if (lower.includes('story') || lower.includes('stories')) triggers.add('stories');
        if (lower.includes('roi')) triggers.add('roi');
        if (lower.includes('lead') || lower.includes('leads')) triggers.add('lead');
        return Array.from(triggers);
    };

    const handleSend = async (overrideText?: string) => {
        const textToSend = overrideText || input;
        if (!textToSend.trim() || isLoading) return;

        const userMsgId = Date.now().toString();
        const userMessage: Message = { id: userMsgId, role: 'user', text: textToSend };
        setMessages(prev => [...prev, userMessage]);
        if (!overrideText) setInput('');
        setIsLoading(true);
        setProcessingStage(`LEEILA is strategizing (${personality} mode)...`);
        const userTriggers = detectTriggerFromUserText(textToSend);
        if (userTriggers.length) onWidgetTrigger?.(userTriggers);

        try {
            const responseText = await sendTextToGemini(textToSend, personality);
            const { cleanText, triggers } = extractWidgetTriggers(responseText);
            if (triggers.length) onWidgetTrigger?.(triggers);
            const modelMessage: Message = { id: (Date.now() + 1).toString(), role: 'model', text: cleanText };
            setMessages(prev => [...prev, modelMessage]);
        } catch (error) {
            setMessages(prev => [...prev, { id: 'err', role: 'system', text: 'Error: Connection lost. Our success team is on it.' }]);
        } finally {
            setIsLoading(false);
            setProcessingStage(null);
        }
    };
    
    const visualizeAudio = useCallback(() => {
        if (!analyserRef.current) return;
        const bufferLength = analyserRef.current.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyserRef.current.getByteTimeDomainData(dataArray);
        let sumSquares = 0.0;
        for (const amplitude of dataArray) {
            const normalized = (amplitude / 128.0) - 1.0;
            sumSquares += normalized * normalized;
        }
        setMicVolume(Math.sqrt(sumSquares / bufferLength)); 
        visualizerFrameRef.current = requestAnimationFrame(visualizeAudio);
    }, []);

    const startVoiceSession = useCallback(async () => {
        if (isListening) return;
        setIsListening(true);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaStreamRef.current = stream;
            const context = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            audioContextRef.current = context;
            const source = context.createMediaStreamSource(stream);
            const analyser = context.createAnalyser();
            analyser.fftSize = 256;
            source.connect(analyser);
            analyserRef.current = analyser;
            visualizeAudio();

            const session = await connectToLiveAgent(
                stream,
                (text) => setInput(text),
                (text) => {
                    setMessages(prev => {
                        const last = prev[prev.length - 1];
                        if (last && last.id === 'live-bubble') return [...prev.slice(0, -1), { ...last, text: last.text + text }];
                        return [...prev, { id: 'live-bubble', role: 'model', text }];
                    });
                },
                () => {
                    setMessages(prev => {
                        const last = prev[prev.length - 1];
                        if (last && last.id === 'live-bubble') return [...prev.slice(0, -1), { ...last, id: Date.now().toString() }];
                        return prev;
                    });
                },
                personality
            );
            sessionRef.current = session;
        } catch (error) {
            console.error(error);
            setIsListening(false);
        }
    }, [isListening, visualizeAudio, personality]);

    const stopVoiceSession = useCallback(() => {
        if (!isListening) return;
        sessionRef.current?.close();
        sessionRef.current = null;
        if (visualizerFrameRef.current) cancelAnimationFrame(visualizerFrameRef.current);
        mediaStreamRef.current?.getTracks().forEach(track => track.stop());
        audioContextRef.current?.close();
        setMicVolume(0);
        setIsListening(false);
        setInput('');
    }, [isListening]);

    return (
        <div className="flex flex-col min-h-[620px] h-[75vh] lg:h-[850px] bg-gray-900/60 rounded-[2rem] sm:rounded-[3rem] border border-teal-500/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-3xl overflow-hidden relative">
            {/* Dynamic Status Bar */}
            <div className="px-10 py-6 border-b border-teal-500/10 flex items-center justify-between bg-gray-950/20">
                <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${isListening ? 'bg-red-500 shadow-[0_0_15px_rgba(239,68,68,1)]' : 'bg-teal-400 shadow-[0_0_15px_rgba(45,212,191,1)]'} animate-pulse`}></div>
                    <span className="text-[12px] font-black text-teal-400/80 uppercase tracking-[0.3em]">
                        {isListening ? `Live Strategy: ${personality}` : `Strategy Portal: ${personality}`}
                    </span>
                </div>
                
                {(isListening || isLoading) && (
                    <div className="flex items-center gap-2 bg-teal-500/10 px-4 py-1.5 rounded-full border border-teal-500/20 animate-in fade-in slide-in-from-top-2 duration-300">
                        <span className="text-[10px] font-black text-teal-400 uppercase tracking-widest">
                            {isLoading ? 'Thinking...' : 'LEEILA is Listening...'}
                        </span>
                        <div className="flex gap-1">
                            <span className="w-1 h-1 bg-teal-400 rounded-full animate-bounce"></span>
                            <span className="w-1 h-1 bg-teal-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                        </div>
                    </div>
                )}
            </div>

            {/* Chat Body */}
            <div className="flex-grow p-10 overflow-y-auto space-y-10 scrollbar-hide">
                {messages.length === 1 && (
                    <div className="flex flex-col gap-6 mb-10">
                        <div className="flex flex-wrap gap-3">
                            {[
                                { label: 'Explore Growth Packs', icon: '🚀' },
                                { label: 'Audit My Current SEO', icon: '🔍' },
                                { label: 'Compare Pricing Plans', icon: '📊' }
                            ].map(item => (
                                <button 
                                    key={item.label}
                                    onClick={() => handleSend(item.label)}
                                    className="px-6 py-4 bg-teal-500/5 border border-teal-500/20 rounded-2xl text-[14px] text-teal-300 font-bold hover:bg-teal-500/10 hover:border-teal-400 transition-all active:scale-95 shadow-lg flex items-center gap-3"
                                >
                                    <span className="text-lg">{item.icon}</span>
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {messages.map((msg) => {
                    const { cleanText, card } = parseMessage(msg.text);
                    return (
                        <div key={msg.id} className={`flex items-start gap-6 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`flex-shrink-0 w-14 h-14 rounded-[1.5rem] flex items-center justify-center border-2 transition-all ${
                                msg.role === 'model' 
                                    ? 'bg-teal-500/10 border-teal-500/30 shadow-[0_0_20px_rgba(45,212,191,0.1)]' 
                                    : 'bg-gray-800 border-gray-700 shadow-2xl'
                            }`}>
                                {msg.role === 'model' ? <VgiIcon className="w-8 h-8 text-teal-400" /> : <UserIcon className="w-8 h-8 text-gray-400" />}
                            </div>
                            <div className={`flex flex-col max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                                <div className={`p-6 rounded-[2.5rem] text-[16px] leading-relaxed shadow-2xl ${
                                    msg.role === 'user' 
                                        ? 'bg-teal-600 text-white rounded-tr-none border border-white/10' 
                                        : 'bg-gray-800/80 text-gray-100 rounded-tl-none border border-teal-500/10 backdrop-blur-md'
                                }`}>
                                    <p className="whitespace-pre-wrap">{cleanText}</p>
                                </div>
                                {card && <ProductCard onAddToCart={onAddToCart} type={card as any} onRequestDemo={() => handleSend(`I want a live demo of the ${card} pack.`)} />}
                            </div>
                        </div>
                    );
                })}
                {isLoading && (
                    <div className="flex items-start gap-6">
                        <div className="w-14 h-14 rounded-[1.5rem] bg-teal-500/10 border-2 border-teal-500/30 flex items-center justify-center"><VgiIcon className="w-8 h-8 text-teal-400 animate-pulse" /></div>
                        <div className="flex items-center gap-3 px-8 py-5 bg-gray-800/40 rounded-full border border-teal-500/10 backdrop-blur-sm">
                            <span className="text-[13px] font-black text-teal-400/60 tracking-widest uppercase animate-pulse">
                                {processingStage || "Analyzing Markets..."}
                            </span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Dashboard */}
            <div className="p-10 bg-gray-950/40 border-t border-teal-500/10 relative">
                {isListening && (
                   <div className="absolute left-[82px] top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-80">
                       {[...Array(8)].map((_, i) => (
                           <div 
                               key={i} 
                               className="w-1.5 bg-teal-400 rounded-full transition-all duration-75"
                               style={{ height: `${Math.max(4, micVolume * 300 * (1 - Math.abs(3.5-i)*0.15))}px` }}
                           />
                       ))}
                   </div>
                )}

                <div className="flex items-center gap-5 max-w-5xl mx-auto">
                    <div className="relative">
                        <button 
                            onClick={isListening ? stopVoiceSession : startVoiceSession}
                            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all relative shadow-2xl border-2 z-10 ${
                                isListening 
                                    ? 'bg-red-500 border-red-400 text-white shadow-[0_0_30px_rgba(239,68,68,0.4)]' 
                                    : 'bg-gray-800 border-teal-500/20 text-teal-400 hover:border-teal-400 hover:bg-gray-700'
                            }`}
                            title={isListening ? "Stop Conversation" : "Start Live Audio Strategy"}
                        >
                            {isListening ? <StopIcon className="w-8 h-8" /> : <MicrophoneIcon className="w-8 h-8" />}
                        </button>
                        {isListening && (
                            <div 
                                className="absolute inset-0 bg-red-500/40 rounded-full -z-0 transition-transform duration-75"
                                style={{ transform: `scale(${1 + micVolume * 2})` }}
                            />
                        )}
                    </div>
                    
                    <div className="flex-grow relative flex items-center">
                        <input 
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder={isListening ? "LEEILA is listening to you..." : "Ask LEEILA about business growth..."}
                            className="w-full bg-gray-800/40 border-2 border-teal-500/10 rounded-full py-6 px-10 pr-20 text-[16px] text-gray-100 focus:outline-none focus:border-teal-500/50 focus:ring-8 focus:ring-teal-500/5 transition-all shadow-inner backdrop-blur-md placeholder:text-gray-600"
                        />
                        <button 
                            onClick={() => handleSend()} 
                            disabled={!input.trim() || isLoading}
                            className="absolute right-4 w-12 h-12 bg-teal-500 text-gray-950 rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 disabled:scale-100 disabled:opacity-30 disabled:grayscale transition-all"
                        >
                            <SendIcon className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;
