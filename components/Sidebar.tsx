
import React from 'react';
import leeilaPortrait from '../2026-Leeila.png';
interface SidebarProps {
    cartItems?: string[];
    onRemoveFromCart?: (index: number) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ cartItems = [], onRemoveFromCart }) => {
    return (
        <aside className="w-full lg:w-[400px] flex flex-col gap-6">
            {/* LEEILA AI Profile Card */}
            <div className="bg-gray-800/40 border border-teal-500/20 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden backdrop-blur-xl shadow-2xl transition-all hover:shadow-teal-500/20 group">
                <div className="relative h-[22rem] sm:h-[26rem] lg:h-[32rem]">
                    <img 
                        src={leeilaPortrait} 
                        alt="LEEILA AI Success Manager" 
                        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent"></div>
                    
                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center gap-2 px-3 py-1 bg-gray-900/80 backdrop-blur-md rounded-full border border-teal-500/30">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        <span className="text-[10px] font-black text-green-400 uppercase tracking-widest">Active Now</span>
                    </div>

                    <div className="absolute bottom-6 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8">
                        <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">LEEILA AI ✨</h3>
                        </div>
                        <p className="text-xs text-teal-400 font-black uppercase tracking-[0.25em] leading-tight">
                            Customer Growth, Support <br/> & Sales Intelligence Agent
                        </p>
                    </div>
                </div>
                
                <div className="p-6 sm:p-8 bg-gray-950/60 border-t border-teal-500/20 relative overflow-hidden group/quote">
                    <p className="text-[13px] sm:text-[15px] text-gray-200 leading-relaxed font-medium relative z-10">
                        <span className="text-teal-400 font-serif text-2xl absolute -left-4 -top-2 opacity-50">"</span>
                        Main yahan hoon aapko clear, honest aur practical growth guidance dene ke liye. Aaiye aapka business saath me scale karte hain.
                        <span className="inline-block w-2 h-4 bg-teal-500 ml-2 animate-pulse align-middle"></span>
                    </p>
                </div>
            </div>

            {/* Mini-Cart Preview Section */}
            {cartItems.length > 0 && (
                <div className="bg-gray-800/40 border border-teal-500/20 rounded-[1.75rem] sm:rounded-[2rem] p-6 sm:p-8 backdrop-blur-xl shadow-2xl animate-in slide-in-from-top-4 duration-500">
                    <div className="flex items-center justify-between mb-4 border-b border-teal-500/10 pb-4">
                        <h4 className="text-xs font-black text-white uppercase tracking-[0.3em]">
                            Selected Add-ons
                        </h4>
                        <span className="bg-teal-500 text-gray-900 text-[10px] font-black px-2 py-0.5 rounded-full">{cartItems.length}</span>
                    </div>
                    <div className="space-y-3 max-h-[200px] overflow-y-auto custom-scrollbar pr-2">
                        {cartItems.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-gray-900/60 rounded-xl border border-teal-500/5 group/cart animate-in slide-in-from-left-4 duration-300">
                                <span className="text-[13px] font-bold text-gray-300">{item}</span>
                                <button 
                                    onClick={() => onRemoveFromCart?.(idx)}
                                    className="text-[10px] text-gray-500 hover:text-red-400 transition-colors uppercase font-black"
                                >
                                    REMOVE
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-teal-500/10 text-center">
                        <p className="text-[10px] text-teal-400 font-black uppercase tracking-widest animate-pulse">Ready for Configuration</p>
                    </div>
                </div>
            )}

        </aside>
    );
};

export default Sidebar;
