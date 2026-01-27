
import React, { useState } from 'react';

interface ProductProps {
    type: 'STARTER' | 'GROWTH' | 'ENTERPRISE' | 'CORE' | 'CONNECT';
    onRequestDemo?: () => void;
    onAddToCart?: (item: string) => void;
}

const products = {
    STARTER: {
        title: 'Swaraj Tech Pack',
        price: '₹89.00',
        mrp: '₹999',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400',
        features: ['Online store in 24h', 'WhatsApp Integration', 'Google Business Sync', 'No-Code Solution'],
        color: 'border-teal-400',
        highlight: 'text-teal-400',
        suggestions: ['All Bio Link + GMB', 'SEO & Content Boost']
    },
    GROWTH: {
        title: 'Udaan Vyapari Pack',
        price: '₹889.00',
        mrp: '₹2,399',
        image: 'https://images.unsplash.com/photo-1551288049-bbbda536339a?auto=format&fit=crop&q=80&w=400',
        features: ['Full E-commerce Platform', 'Marketing Assets', 'SEO Tools Included', 'Attract & Retain Tools'],
        color: 'border-purple-500',
        highlight: 'text-purple-400',
        suggestions: ['PR LAUNCH', 'Digital Expansion Pack']
    },
    ENTERPRISE: {
        title: 'Digital Dominance Pack',
        price: '₹4,500.00',
        mrp: '₹7,000',
        image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=400',
        features: ['Full-service Social Media', 'Paid Ads Management', 'Advanced SEO Opt', 'Unlimited Scale Support'],
        color: 'border-amber-400',
        highlight: 'text-amber-400',
        suggestions: ['Business Growth Consultation', 'PR LAUNCH']
    },
    CORE: {
        title: 'Vikas Growth Pro',
        price: '₹1,599.00',
        mrp: '₹4,500',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400',
        features: ['Advanced AI Features', 'Weekly Reels/Posts', 'Blog Schema Markup', 'Deep Growth Analytics'],
        color: 'border-blue-400',
        highlight: 'text-blue-400',
        suggestions: ['WhatsApp Automations', 'SaaS MVP Development']
    },
    CONNECT: {
        title: 'Raftar Booster Pack',
        price: '₹1,899/mo',
        mrp: '₹6,500',
        image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=400',
        features: ['Local SEO Boost', 'Near Me Ranking', 'WhatsApp Automation', 'Premium Resources'],
        color: 'border-emerald-400',
        highlight: 'text-emerald-400',
        suggestions: ['Digital Dominance', 'AI Chatbot & Assistant']
    }
};

const ProductCard: React.FC<ProductProps> = ({ type, onRequestDemo, onAddToCart }) => {
    const product = products[type];
    const [isSelecting, setIsSelecting] = useState(false);
    const [hasBeenSelected, setHasBeenSelected] = useState(false);
    const [isCompareOpen, setIsCompareOpen] = useState(false);
    const [addedItems, setAddedItems] = useState<Set<string>>(new Set());

    if (!product) return null;

    const handleSelect = () => {
        setIsSelecting(true);
        setHasBeenSelected(true);
        setTimeout(() => {
            setIsSelecting(false);
        }, 2000);
    };

    const handleSuggestionAdd = (suggest: string) => {
        onAddToCart?.(suggest);
        setAddedItems(prev => new Set(prev).add(suggest));
        setTimeout(() => {
            setAddedItems(prev => {
                const next = new Set(prev);
                next.delete(suggest);
                return next;
            });
        }, 2000);
    };

    return (
        <div className={`my-6 bg-gray-800/90 rounded-[2rem] overflow-hidden border-2 shadow-2xl max-w-sm transition-all duration-500 group relative ${
            hasBeenSelected 
                ? `border-teal-400 ring-4 ring-teal-500/10 shadow-[0_0_40px_rgba(45,212,191,0.25)]` 
                : `${product.color} hover:shadow-${product.color.split('-')[1]}-500/20`
        }`}>
            {/* Local Comparison Overlay Slide-in */}
            <div className={`absolute inset-0 z-40 bg-gray-900/95 backdrop-blur-xl transition-transform duration-500 ease-out flex flex-col ${
                isCompareOpen ? 'translate-x-0' : 'translate-x-full'
            }`}>
                <div className="p-6 border-b border-teal-500/10 flex justify-between items-center bg-gray-950/40">
                    <h5 className="text-xs font-black text-white uppercase tracking-widest">Compare Matrix</h5>
                    <button 
                        onClick={() => setIsCompareOpen(false)}
                        className="w-8 h-8 rounded-full bg-gray-800 hover:bg-red-500/20 hover:text-red-400 text-gray-400 flex items-center justify-center transition-all"
                    >
                        ✕
                    </button>
                </div>
                <div className="flex-grow overflow-auto p-4 custom-scrollbar">
                    <table className="w-full text-[11px] text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-800">
                                <th className="py-3 font-black text-gray-500 uppercase">Dim</th>
                                <th className="py-3 px-2 text-teal-400 font-black uppercase">Swaraj</th>
                                <th className="py-3 px-2 text-purple-400 font-black uppercase">Udaan</th>
                            </tr>
                        </thead>
                        <tbody className="text-gray-300">
                            <tr className="border-b border-gray-800/50">
                                <td className="py-4 font-bold text-gray-400">Setup</td>
                                <td className="py-4 px-2">24h</td>
                                <td className="py-4 px-2">72h</td>
                            </tr>
                            <tr className="border-b border-gray-800/50">
                                <td className="py-4 font-bold text-gray-400">SEO</td>
                                <td className="py-4 px-2">Basic</td>
                                <td className="py-4 px-2">Pro</td>
                            </tr>
                            <tr className="border-b border-gray-800/50">
                                <td className="py-4 font-bold text-gray-400">Support</td>
                                <td className="py-4 px-2">Email</td>
                                <td className="py-4 px-2">Priority</td>
                            </tr>
                            <tr>
                                <td className="py-4 font-bold text-gray-400">Automation</td>
                                <td className="py-4 px-2">No</td>
                                <td className="py-4 px-2">Partial</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="p-6 border-t border-gray-800 bg-gray-950/20">
                    <button 
                        onClick={() => setIsCompareOpen(false)}
                        className="w-full py-3 bg-teal-500/10 border border-teal-500/30 text-teal-400 font-black rounded-xl text-[10px] uppercase tracking-widest hover:bg-teal-500 hover:text-gray-950 transition-all"
                    >
                        Return to Pack
                    </button>
                </div>
            </div>

            {/* Selection Status Badge */}
            {hasBeenSelected && (
                <div className="absolute top-4 right-4 z-20 bg-teal-500 text-gray-950 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-xl animate-in fade-in zoom-in-75 duration-500">
                    {isSelecting ? 'Confirming...' : 'Plan Locked'}
                </div>
            )}

            <div className="relative h-40">
                <img src={product.image} alt={product.title} className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-800 to-transparent"></div>
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h4 className="text-white font-black text-xl">{product.title}</h4>
                        <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mt-1">MRP: <span className="line-through">{product.mrp}</span></p>
                    </div>
                    <span className="bg-teal-500/20 text-teal-300 text-xs px-3 py-1.5 rounded-full font-black border border-teal-500/20">{product.price}</span>
                </div>
                <ul className="space-y-3 mb-6">
                    {product.features.map((f, i) => (
                        <li key={i} className="text-sm text-gray-300 flex items-center gap-3">
                            <span className="text-teal-400 bg-teal-400/10 w-5 h-5 rounded-full flex items-center justify-center text-[10px]">✓</span> {f}
                        </li>
                    ))}
                </ul>
                <div className="space-y-3">
                    <button 
                        onClick={handleSelect}
                        disabled={isSelecting}
                        className={`w-full py-4 font-black rounded-2xl text-[14px] uppercase tracking-widest transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.3)] active:scale-95 flex items-center justify-center gap-2 ${
                            isSelecting 
                            ? 'bg-green-500 text-gray-900 scale-[1.05] cursor-not-allowed' 
                            : 'bg-teal-500 hover:bg-teal-400 text-gray-950 hover:shadow-teal-500/40'
                        }`}
                    >
                        {isSelecting ? (
                            <>
                                <span className="text-lg animate-spin">⏳</span> Selected
                            </>
                        ) : (
                            hasBeenSelected ? 'Reselect Plan' : 'Select This Pack'
                        )}
                    </button>
                    
                    <button 
                        onClick={onRequestDemo}
                        className="w-full py-4 bg-gray-900/50 border-2 border-teal-500/20 text-teal-400 font-black rounded-2xl text-[12px] uppercase tracking-widest transition-all hover:bg-teal-500/10 hover:border-teal-500/50 active:scale-95 shadow-lg flex items-center justify-center gap-2"
                    >
                        📽️ Request a Live Demo
                    </button>

                    <div className="grid grid-cols-2 gap-3 pt-2 pb-4">
                        <button 
                            onClick={() => setIsCompareOpen(true)}
                            className="py-2.5 text-[10px] text-gray-400 hover:text-teal-400 font-black uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-1.5 border border-gray-700 rounded-xl hover:border-teal-500/30"
                        >
                            ⚖️ Compare Packs
                        </button>
                        <button className="py-2.5 text-[10px] text-gray-400 hover:text-teal-400 font-black uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-1.5 border border-gray-700 rounded-xl hover:border-teal-500/30">
                            📄 Detail Sheet
                        </button>
                    </div>

                    {/* Recommendation Section with Enhanced Hover Effects */}
                    <div className="mt-4 pt-4 border-t border-gray-800">
                        <h5 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] mb-3 text-center">You might also need</h5>
                        <div className="space-y-2">
                            {product.suggestions.map((suggest, i) => {
                                const isAdded = addedItems.has(suggest);
                                return (
                                    <div 
                                        key={i} 
                                        onClick={() => !isAdded && handleSuggestionAdd(suggest)}
                                        className={`flex items-center justify-between p-3 bg-gray-900/60 rounded-xl border transition-all duration-300 group/suggest cursor-pointer ${
                                            isAdded ? 'border-green-500/50 bg-green-500/5' : 'border-teal-500/5 hover:border-teal-500/20'
                                        }`}
                                    >
                                        <span className={`text-[11px] font-bold transition-all duration-300 ${
                                            isAdded ? 'text-green-400 translate-x-1' : 'text-gray-400 group-hover/suggest:text-teal-400 group-hover/suggest:-translate-y-0.5'
                                        }`}>
                                            {suggest}
                                        </span>
                                        <span className={`text-[10px] font-black transition-all duration-300 ${
                                            isAdded ? 'text-green-400 opacity-100' : 'text-teal-500 opacity-0 group-hover/suggest:opacity-100 group-hover/suggest:translate-x-1'
                                        }`}>
                                            {isAdded ? '✓ ADDED' : '+ ADD'}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
