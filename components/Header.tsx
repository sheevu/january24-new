
import React from 'react';
import { VgiIcon } from './icons/VgiIcon';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-gray-900/50 backdrop-blur-lg border-b border-teal-500/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <VgiIcon className="h-8 w-8 text-teal-400" />
            <h1 className="text-xl font-bold tracking-tight text-white">
              LEEILA AI
            </h1>
          </div>
          <nav className="flex items-center space-x-4">
             <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider">Sudarshan AI Labs Pvt. Ltd.</span>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
