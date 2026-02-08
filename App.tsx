
import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import Header from './components/Header';
import AiAgents from './components/AiAgents';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f1a] via-[#0a0f1a] to-[#0d2a2c]">
      <Header />
      <main className="container mx-auto px-4 py-8 md:px-8 md:py-12">
        <AiAgents />
      </main>
      <footer className="text-center py-6 text-sm text-gray-500">
        <p>LEEILA AI by Sudarshan AI Labs &copy; 2024. All rights reserved.</p>
      </footer>
      <Analytics />
    </div>
  );
};

export default App;
