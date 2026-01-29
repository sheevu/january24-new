
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ChatInterface from './ChatInterface';
import Sidebar from './Sidebar';
import type { Personality, WidgetTrigger } from '../types';
import SuccessStoriesCarousel from './SuccessStoriesCarousel';
import LeadQualificationForm from './LeadQualificationForm';
import { generateGrowthStrategy, generateRoiBreakdown } from '../services/geminiService';

const AiAgents: React.FC = () => {
  const [personality] = useState<Personality>('friendly');
  const [cartItems, setCartItems] = useState<string[]>([]);

  const services = useMemo(() => ([
    { name: 'Swaraj Tech Pack', price: '₹89', mrp: '₹999', offerValue: 89, mrpValue: 999, impact: 'Online store live in 24h', url: 'https://www.sudarshan-ai-labs.com/product-page/swaraj-tech-pack-89', uplift: 0.22 },
    { name: 'Prarambh Kick-Start Pack', price: '₹499', mrp: '₹1,500', offerValue: 499, mrpValue: 1500, impact: 'Launch-ready product bundle', url: 'https://www.sudarshan-ai-labs.com/product-page/prarambh-kick-start-pack-499', uplift: 0.26 },
    { name: 'Udaan Vyapari Pack', price: '₹889', mrp: '₹2,399', offerValue: 889, mrpValue: 2399, impact: 'Full e-commerce + marketing assets', url: 'https://www.sudarshan-ai-labs.com/product-page/udaan-vyapari-pack-889', uplift: 0.32 },
    { name: 'Prabhav Dominator Pack', price: '₹1,399/mo', mrp: '₹3,200', offerValue: 1399, mrpValue: 3200, impact: 'Local brand visibility & ads', url: 'https://www.sudarshan-ai-labs.com/product-page/prabhav-dominator-pack-1399-month', uplift: 0.28 },
    { name: 'Vikas Growth Pro Pack', price: '₹1,599', mrp: '₹4,500', offerValue: 1599, mrpValue: 4500, impact: 'AI content + deep analytics', url: 'https://www.sudarshan-ai-labs.com/product-page/vikas-growth-pro-pack-1599', uplift: 0.34 },
    { name: 'Raftar Booster Pack', price: '₹1,899/mo', mrp: '₹6,500', offerValue: 1899, mrpValue: 6500, impact: 'Local SEO + WhatsApp automation', url: 'https://www.sudarshan-ai-labs.com/product-page/raftar-booster-pack-1899-month', uplift: 0.38 },
    { name: 'Business Growth Consultation', price: '₹499', mrp: '₹3,500', offerValue: 499, mrpValue: 3500, impact: 'Clarity on direction & priorities', url: 'https://www.sudarshan-ai-labs.com/product-page/business-growth-consultation', uplift: 0.18 },
    { name: 'WhatsApp Business Automations (Basic)', price: '₹129', mrp: '₹899', offerValue: 129, mrpValue: 899, impact: 'Faster replies, higher conversions', url: 'https://www.sudarshan-ai-labs.com/product-page/whatsapp-business-automations-meta-suite-optimise-basic', uplift: 0.14 },
    { name: 'All above + Catalog Builder (Pro)', price: '₹599', mrp: '₹1,499', offerValue: 599, mrpValue: 1499, impact: 'Catalog creation made simple', url: 'https://www.sudarshan-ai-labs.com/product-page/all-above-catalog-builder-pro', uplift: 0.19 },
    { name: 'SaaS & AI Tool Development (MVP)', price: '₹2,999', mrp: '₹6,999', offerValue: 2999, mrpValue: 6999, impact: 'Test and launch new software fast', url: 'https://www.sudarshan-ai-labs.com/product-page/saas-ai-tool-development-mvp', uplift: 0.3 },
    { name: 'Excel & Google Sheets Automation', price: '₹1,999', mrp: '₹4,999', offerValue: 1999, mrpValue: 4999, impact: 'Automate daily ops & reporting', url: 'https://www.sudarshan-ai-labs.com/product-page/excel-google-sheets-automation', uplift: 0.21 },
    { name: 'Digital Dominance Pack', price: '₹4,500', mrp: '₹7,000', offerValue: 4500, mrpValue: 7000, impact: 'Full social + paid ads + SEO', url: 'https://www.sudarshan-ai-labs.com/product-page/digital-dominance-pack', uplift: 0.42 },
    { name: 'PR LAUNCH', price: '₹899', mrp: '₹2,499', offerValue: 899, mrpValue: 2499, impact: 'Press + credibility boost', url: 'https://www.sudarshan-ai-labs.com/product-page/pr-launch', uplift: 0.24 },
    { name: 'Digital Foundation Pack', price: '₹1,500', mrp: '₹3,500', offerValue: 1500, mrpValue: 3500, impact: 'Solid online presence setup', url: 'https://www.sudarshan-ai-labs.com/product-page/digital-foundation-pack', uplift: 0.27 },
    { name: 'Digital Expansion Pack', price: '₹3,000', mrp: '₹5,500', offerValue: 3000, mrpValue: 5500, impact: 'Social growth expansion bundle', url: 'https://www.sudarshan-ai-labs.com/product-page/digital-expansion-pack', uplift: 0.35 },
    { name: 'Research, Blogs & Article Writing', price: '₹499', mrp: '₹999', offerValue: 499, mrpValue: 999, impact: 'Authority-building content', url: 'https://www.sudarshan-ai-labs.com/product-page/research-blogs-article-writing', uplift: 0.12 },
    { name: 'Landing Pages (Lead Gen)', price: '₹699', mrp: '₹2,099', offerValue: 699, mrpValue: 2099, impact: 'Lead capture + higher enquiries', url: 'https://www.sudarshan-ai-labs.com/product-page/landing-pages-lead-generation', uplift: 0.2 },
    { name: 'Full Custom Website (5 pages)', price: '₹3,500', mrp: '₹9,600', offerValue: 3500, mrpValue: 9600, impact: 'Trustworthy brand presence', url: 'https://www.sudarshan-ai-labs.com/product-page/full-custom-website-5-pages', uplift: 0.26 },
    { name: 'Resume Writing', price: '₹99', mrp: '₹299', offerValue: 99, mrpValue: 299, impact: 'Professional profile upgrade', url: 'https://www.sudarshan-ai-labs.com/product-page/resume-writing', uplift: 0.08 },
    { name: 'AI Chatbot & Assistant', price: '₹499', mrp: '₹1,499', offerValue: 499, mrpValue: 1499, impact: '24x7 customer support', url: 'https://www.sudarshan-ai-labs.com/product-page/ai-chatbot-assistant', uplift: 0.23 },
    { name: 'SEO & Content Boost', price: '₹599', mrp: '₹1,899', offerValue: 599, mrpValue: 1899, impact: 'Search visibility + content', url: 'https://www.sudarshan-ai-labs.com/product-page/seo-content-boost', uplift: 0.29 },
    { name: 'All Bio Link + GMB Profile', price: '₹229', mrp: '₹1,200', offerValue: 229, mrpValue: 1200, impact: 'Verified GMB + link hub', url: 'https://www.sudarshan-ai-labs.com/product-page/all-bio-link-gmb-profile-verified-5-links', uplift: 0.16 },
  ]), []);

  const [serviceIndex, setServiceIndex] = useState(0);
  const [selectedService, setSelectedService] = useState(() => services[0]);
  const [roiInputs, setRoiInputs] = useState({
    revenue: '100000',
    leads: '120',
    presence: 'basic',
    pain: 'leads',
  });
  const [roiResult, setRoiResult] = useState<string | null>(null);
  const [savingsResult, setSavingsResult] = useState<string | null>(null);
  const [roiNarrative, setRoiNarrative] = useState<string | null>(null);
  const [roiNarrativeLoading, setRoiNarrativeLoading] = useState(false);
  const [toastIndex, setToastIndex] = useState(0);
  const [showRoiWidget, setShowRoiWidget] = useState(true);
  const [showStoriesWidget, setShowStoriesWidget] = useState(false);
  const [showLeadWidget, setShowLeadWidget] = useState(false);
  const [showPackagesWidget, setShowPackagesWidget] = useState(true);
  const [strategyInputs, setStrategyInputs] = useState({
    businessType: '',
    revenue: '',
  });
  const [strategyResult, setStrategyResult] = useState<string | null>(null);
  const [strategyLoading, setStrategyLoading] = useState(false);

  const roiRef = useRef<HTMLDivElement>(null);
  const storiesRef = useRef<HTMLDivElement>(null);
  const leadRef = useRef<HTMLDivElement>(null);
  const packagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setServiceIndex(prev => (prev + 1) % services.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [services.length]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setToastIndex(prev => (prev + 1) % 5);
    }, 5200);
    return () => window.clearInterval(interval);
  }, []);

  const visibleServices = useMemo(() => {
    const count = 6;
    return Array.from({ length: count }, (_, i) => services[(serviceIndex + i) % services.length]);
  }, [services, serviceIndex]);

  const toastMessages = [
    'Nandini Boutique just subscribed to Udaan Vyapari Pack.',
    'Sharma Kirana activated Raftar Booster Pack.',
    'Lucknow Clinic booked Business Growth Consultation.',
    'Classic Salon boosted leads with Prabhav Dominator Pack.',
    'UP Handloom started with Swaraj Tech Pack @ ₹89.',
  ];

  const formatMoney = (value: number) => value.toLocaleString('en-IN', { maximumFractionDigits: 0 });

  const handleRoiCalc = async () => {
    const revenue = Number(roiInputs.revenue.replace(/[^0-9.]/g, '')) || 0;
    const leads = Number(roiInputs.leads.replace(/[^0-9.]/g, '')) || 0;
    const uplift = selectedService?.uplift ?? 0.25;
    const revenueGain = Math.round(revenue * uplift);
    const leadGain = Math.round(leads * (uplift + 0.08));
    const roi = selectedService?.offerValue ? (revenueGain / selectedService.offerValue) : 0;
    setRoiResult(
      `Aapke current snapshot ke basis par, estimated +₹${formatMoney(revenueGain)} monthly uplift aur +${leadGain} leads possible. ROI ~${roi.toFixed(1)}x (selected: ${selectedService?.name}).`
    );
    setRoiNarrative(null);
    setRoiNarrativeLoading(true);
    try {
      const narrative = await generateRoiBreakdown({
        revenue: roiInputs.revenue,
        leads: roiInputs.leads,
        presence: roiInputs.presence,
        pain: roiInputs.pain,
        planName: selectedService?.name || 'Plan not selected',
        uplift
      }, personality);
      setRoiNarrative(narrative);
    } catch (error) {
      setRoiNarrative('ROI explanation currently unavailable. Kripya thodi der baad try karein.');
    } finally {
      setRoiNarrativeLoading(false);
    }
  };

  const handleSavingsCalc = () => {
    if (!selectedService?.mrpValue || !selectedService?.offerValue) {
      setSavingsResult('Exact savings ke liye plan select karein ya budget batayein.');
      return;
    }
    const savings = selectedService.mrpValue - selectedService.offerValue;
    const percent = Math.round((savings / selectedService.mrpValue) * 100);
    setSavingsResult(
      `${selectedService.name} par aap ₹${formatMoney(savings)} save kar rahe hain (${percent}% off).`
    );
  };

  const handleAddToCart = (item: string) => {
    setCartItems(prev => [...prev, item]);
  };

  const handleRemoveFromCart = (index: number) => {
    setCartItems(prev => prev.filter((_, i) => i !== index));
  };

  const handleWidgetTrigger = useCallback((triggers: WidgetTrigger[]) => {
    triggers.forEach((trigger) => {
      if (trigger === 'roi') {
        setShowRoiWidget(true);
        roiRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (trigger === 'stories') {
        setShowStoriesWidget(true);
        storiesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (trigger === 'lead') {
        setShowLeadWidget(true);
        leadRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      if (trigger === 'packages') {
        setShowPackagesWidget(true);
        packagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleGenerateStrategy = async () => {
    setStrategyResult(null);
    setStrategyLoading(true);
    try {
      const result = await generateGrowthStrategy(strategyInputs.businessType, strategyInputs.revenue, personality);
      setStrategyResult(result);
    } catch (error) {
      setStrategyResult('Strategy abhi generate nahi ho pa rahi. Kripya thodi der baad try karein.');
    } finally {
      setStrategyLoading(false);
    }
  };

  return (
    <section id="ai-agents" className="relative py-12">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl bg-teal-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_380px] gap-8 items-start">
          <div className="space-y-8 order-2 lg:order-1">
            <ChatInterface
              personality={personality}
              onAddToCart={handleAddToCart}
              onWidgetTrigger={handleWidgetTrigger}
            />

            {/* Interactive Widgets */}
            <div className="bg-gray-900/60 border border-teal-500/20 rounded-[2rem] p-6 sm:p-8 shadow-2xl backdrop-blur-xl">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-white tracking-tight">Growth Impact Widgets</h3>
                  <p className="text-xs text-teal-300 uppercase tracking-[0.25em] mt-1">Live Strategy Signals</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-[10px] text-emerald-300 font-black uppercase tracking-widest">Optimized</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 mb-6 text-[10px] text-teal-300 uppercase tracking-[0.2em]">
                <span className="text-gray-500">Smart Triggers:</span>
                <button
                  onClick={() => setShowRoiWidget(true)}
                  className="px-3 py-1 rounded-full border border-teal-500/20 hover:border-teal-400 transition-all"
                >
                  ROI
                </button>
                <button
                  onClick={() => setShowStoriesWidget(true)}
                  className="px-3 py-1 rounded-full border border-teal-500/20 hover:border-teal-400 transition-all"
                >
                  Stories
                </button>
                <button
                  onClick={() => setShowLeadWidget(true)}
                  className="px-3 py-1 rounded-full border border-teal-500/20 hover:border-teal-400 transition-all"
                >
                  Lead Form
                </button>
                <button
                  onClick={() => setShowPackagesWidget(true)}
                  className="px-3 py-1 rounded-full border border-teal-500/20 hover:border-teal-400 transition-all"
                >
                  Compare Plans
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { title: 'Lead Velocity', value: '+42%', desc: 'Month-on-month uplift', color: 'text-emerald-400' },
                  { title: 'Trust Score', value: '8.9/10', desc: 'Local credibility boost', color: 'text-teal-400' },
                  { title: 'Cost Efficiency', value: '3.2x', desc: 'ROI vs spend', color: 'text-amber-400' },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-950/40 border border-teal-500/10 rounded-2xl p-5 hover:border-teal-500/30 transition-all">
                    <p className="text-[11px] text-gray-500 uppercase tracking-[0.25em]">{item.title}</p>
                    <p className={`text-2xl font-black mt-2 ${item.color}`}>{item.value}</p>
                    <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6">
                <div className="bg-gray-950/50 border border-teal-500/10 rounded-2xl p-5">
                  <p className="text-[11px] text-gray-500 uppercase tracking-[0.2em]">Growth Momentum</p>
                  <div className="mt-4 space-y-3">
                    {[
                      { label: 'Visibility', value: 82 },
                      { label: 'Leads', value: 68 },
                      { label: 'Trust', value: 74 },
                    ].map((metric) => (
                      <div key={metric.label}>
                        <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                          <span>{metric.label}</span>
                          <span className="text-teal-300 font-bold">{metric.value}%</span>
                        </div>
                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-teal-500 via-emerald-400 to-amber-300 animate-pulse"
                            style={{ width: `${metric.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  {showRoiWidget && (
                    <div ref={roiRef} className="bg-gray-950/50 border border-teal-500/10 rounded-2xl p-5 flex flex-col gap-4">
                      <div>
                        <p className="text-[11px] text-gray-500 uppercase tracking-[0.2em]">Business Snapshot</p>
                        <p className="text-sm text-gray-300 mt-2">
                          Apna current business view batayein, hum impact estimate karenge.
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className="text-xs text-gray-400">
                          Monthly Revenue (₹)
                          <input
                            value={roiInputs.revenue}
                            onChange={(e) => setRoiInputs(prev => ({ ...prev, revenue: e.target.value }))}
                            className="mt-2 w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
                            placeholder="e.g. 100000"
                          />
                        </label>
                        <label className="text-xs text-gray-400">
                          Monthly Leads
                          <input
                            value={roiInputs.leads}
                            onChange={(e) => setRoiInputs(prev => ({ ...prev, leads: e.target.value }))}
                            className="mt-2 w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
                            placeholder="e.g. 120"
                          />
                        </label>
                        <label className="text-xs text-gray-400">
                          Digital Presence
                          <select
                            value={roiInputs.presence}
                            onChange={(e) => setRoiInputs(prev => ({ ...prev, presence: e.target.value }))}
                            className="mt-2 w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
                          >
                            <option value="none">None</option>
                            <option value="basic">Basic</option>
                            <option value="active">Active</option>
                          </select>
                        </label>
                        <label className="text-xs text-gray-400">
                          Main Pain Point
                          <select
                            value={roiInputs.pain}
                            onChange={(e) => setRoiInputs(prev => ({ ...prev, pain: e.target.value }))}
                            className="mt-2 w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
                          >
                            <option value="leads">Leads</option>
                            <option value="visibility">Visibility</option>
                            <option value="trust">Trust</option>
                            <option value="automation">Automation</option>
                          </select>
                        </label>
                      </div>
                      <div className="rounded-xl border border-teal-500/10 bg-gray-900/40 p-3 text-xs text-gray-300">
                        Selected plan: <span className="text-teal-300 font-semibold">{selectedService?.name}</span>
                      </div>
                      <div className="mt-1 flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={handleRoiCalc}
                          className="w-full sm:w-auto flex-1 px-5 py-3 bg-teal-500 text-gray-950 font-black rounded-xl text-xs uppercase tracking-widest hover:scale-[1.02] transition-all"
                        >
                          Calculate ROI
                        </button>
                        <button
                          onClick={handleSavingsCalc}
                          className="w-full sm:w-auto flex-1 px-5 py-3 bg-gray-900/60 border border-teal-500/30 text-teal-300 font-black rounded-xl text-xs uppercase tracking-widest hover:bg-teal-500/10 transition-all"
                        >
                          Check Savings
                        </button>
                      </div>
                      {(roiResult || savingsResult) && (
                        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-xs text-emerald-200">
                          <p>{roiResult || savingsResult}</p>
                          {roiResult && savingsResult && <p className="mt-2">{savingsResult}</p>}
                          {roiNarrativeLoading && <p className="mt-2 text-emerald-100">LEEILA is explaining ROI...</p>}
                          {roiNarrative && <p className="mt-2 text-emerald-100">{roiNarrative}</p>}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="bg-gray-950/50 border border-teal-500/10 rounded-2xl p-5 flex flex-col gap-4">
                    <div>
                      <p className="text-[11px] text-gray-500 uppercase tracking-[0.2em]">AI Growth Strategy</p>
                      <p className="text-sm text-gray-300 mt-2">
                        Business type aur revenue ke basis par 3-step roadmap generate karein.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        value={strategyInputs.businessType}
                        onChange={(e) => setStrategyInputs(prev => ({ ...prev, businessType: e.target.value }))}
                        className="w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
                        placeholder="Business type (e.g. salon)"
                      />
                      <input
                        value={strategyInputs.revenue}
                        onChange={(e) => setStrategyInputs(prev => ({ ...prev, revenue: e.target.value }))}
                        className="w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
                        placeholder="Monthly revenue (₹)"
                      />
                    </div>
                    <button
                      onClick={handleGenerateStrategy}
                      disabled={strategyLoading}
                      className="w-full px-5 py-3 bg-emerald-400 text-gray-950 font-black rounded-xl text-xs uppercase tracking-widest hover:scale-[1.02] transition-all disabled:opacity-60 disabled:scale-100"
                    >
                      {strategyLoading ? 'Generating Strategy...' : 'Generate ✨ AI Strategy'}
                    </button>
                    {strategyResult && (
                      <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-xs text-emerald-200 whitespace-pre-wrap">
                        {strategyResult}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {(showStoriesWidget || showLeadWidget) && (
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {showStoriesWidget && (
                    <div ref={storiesRef}>
                      <SuccessStoriesCarousel />
                    </div>
                  )}
                  {showLeadWidget && (
                    <div ref={leadRef}>
                      <LeadQualificationForm />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Services, Pricing, and Growth Impact */}
            {showPackagesWidget && (
            <div ref={packagesRef} className="bg-gray-800/40 border border-teal-500/20 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 border-b border-teal-500/10 pb-4">
                <h4 className="text-xs font-black text-white uppercase tracking-[0.3em]">
                  Services & Impact
                </h4>
                <span className="text-[10px] text-emerald-400 font-black uppercase bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Crazy Discount
                </span>
              </div>

              <div className="bg-gray-900/60 border border-teal-500/10 rounded-2xl p-4 mb-6">
                <p className="text-[12px] text-gray-300 leading-relaxed">
                  Growth ka simple promise: zyada visibility, better trust, aur steady leads. Har plan me MRP ke
                  against aapko high-value savings milti hai — isliye ROI fast aata hai.
                </p>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="text-[11px] text-gray-500 uppercase tracking-[0.2em]">
                  Auto-rotating highlights
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <button
                    onClick={() => setServiceIndex(prev => (prev - 1 + services.length) % services.length)}
                    className="w-7 h-7 rounded-full border border-teal-500/20 hover:border-teal-400 hover:text-teal-300 transition-all"
                    aria-label="Previous services"
                  >
                    ‹
                  </button>
                  <button
                    onClick={() => setServiceIndex(prev => (prev + 1) % services.length)}
                    className="w-7 h-7 rounded-full border border-teal-500/20 hover:border-teal-400 hover:text-teal-300 transition-all"
                    aria-label="Next services"
                  >
                    ›
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {visibleServices.map((service) => (
                  <a
                    key={service.name}
                    href={service.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setSelectedService(service)}
                    className="p-4 bg-gray-900/50 border border-teal-500/10 rounded-2xl hover:border-teal-500/40 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[13px] font-bold text-gray-100">{service.name}</p>
                        <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mt-1">Impact</p>
                        <p className="text-[12px] text-teal-300">{service.impact}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[12px] text-teal-300 font-black">{service.price}</p>
                        <p className="text-[10px] text-gray-500 uppercase">
                          MRP {service.mrp}
                        </p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            )}
          </div>

          <div className="w-full order-1 lg:order-2 lg:sticky lg:top-24">
            <Sidebar 
              cartItems={cartItems}
              onRemoveFromCart={handleRemoveFromCart}
            />
          </div>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-50 max-w-[260px]">
        <div className="rounded-2xl border border-emerald-500/20 bg-gray-950/80 p-4 text-xs text-emerald-200 shadow-2xl animate-in slide-in-from-right-4 duration-500">
          <p className="text-emerald-300 font-bold uppercase tracking-widest text-[10px] mb-2">Trending Now</p>
          <p>{toastMessages[toastIndex]}</p>
        </div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-[11px] text-gray-600 font-bold uppercase tracking-[0.4em] flex items-center justify-center gap-3">
          <span className="w-12 h-[1px] bg-gray-800"></span>
          SECURE AES-256 ENCRYPTED CHANNEL
          <span className="w-12 h-[1px] bg-gray-800"></span>
        </p>
      </div>
    </section>
  );
};

export default AiAgents;
