import React, { useEffect, useState } from 'react';

const defaultStories = [
  {
    name: 'Classic Salon, Lucknow',
    result: '+38% walk-ins in 45 days',
    detail: 'Local SEO + WhatsApp automation se repeat clients badhe.'
  },
  {
    name: 'Sharma Kirana',
    result: '2.4x order enquiries',
    detail: 'GMB optimization + offer posts ne trust build kiya.'
  },
  {
    name: 'Nandini Boutique',
    result: '₹1.2L extra monthly uplift',
    detail: 'Reels + catalog strategy se new buyers aaye.'
  },
  {
    name: 'Lucknow Clinic',
    result: '+52 qualified leads',
    detail: 'Landing page + lead form + follow-up automation.'
  }
];

interface SuccessStoriesCarouselProps {
  stories?: typeof defaultStories;
}

const SuccessStoriesCarousel: React.FC<SuccessStoriesCarouselProps> = ({ stories = defaultStories }) => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => setActive(prev => (prev + 1) % stories.length), 5200);
    return () => window.clearInterval(timer);
  }, [stories.length]);

  const story = stories[active];

  return (
    <div className="bg-gray-950/50 border border-teal-500/10 rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[11px] text-gray-500 uppercase tracking-[0.2em]">Success Stories</p>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <button
            onClick={() => setActive(prev => (prev - 1 + stories.length) % stories.length)}
            className="w-7 h-7 rounded-full border border-teal-500/20 hover:border-teal-400 hover:text-teal-300 transition-all"
            aria-label="Previous story"
          >
            ‹
          </button>
          <button
            onClick={() => setActive(prev => (prev + 1) % stories.length)}
            className="w-7 h-7 rounded-full border border-teal-500/20 hover:border-teal-400 hover:text-teal-300 transition-all"
            aria-label="Next story"
          >
            ›
          </button>
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-sm text-white font-bold">{story.name}</p>
        <p className="text-lg text-emerald-300 font-black">{story.result}</p>
        <p className="text-xs text-gray-400">{story.detail}</p>
      </div>
    </div>
  );
};

export default SuccessStoriesCarousel;
