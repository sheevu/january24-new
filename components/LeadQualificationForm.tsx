import React, { useState } from 'react';

const LeadQualificationForm: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    business: '',
    city: '',
    phone: '',
    revenue: '',
    pain: 'leads'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-gray-950/50 border border-teal-500/10 rounded-2xl p-5">
      <p className="text-[11px] text-gray-500 uppercase tracking-[0.2em]">Lead Qualification</p>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            value={form.name}
            onChange={handleChange('name')}
            placeholder="Name"
            className="w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
          />
          <input
            value={form.phone}
            onChange={handleChange('phone')}
            placeholder="Phone / WhatsApp"
            className="w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
          />
          <input
            value={form.business}
            onChange={handleChange('business')}
            placeholder="Business type"
            className="w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
          />
          <input
            value={form.city}
            onChange={handleChange('city')}
            placeholder="City / Area"
            className="w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
          />
          <input
            value={form.revenue}
            onChange={handleChange('revenue')}
            placeholder="Monthly revenue (₹)"
            className="w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
          />
          <select
            value={form.pain}
            onChange={handleChange('pain')}
            className="w-full rounded-xl border border-teal-500/20 bg-gray-900/60 px-3 py-2 text-sm text-white focus:border-teal-400 focus:outline-none"
          >
            <option value="leads">Leads</option>
            <option value="visibility">Visibility</option>
            <option value="trust">Trust</option>
            <option value="automation">Automation</option>
          </select>
          <button
            type="submit"
            className="sm:col-span-2 w-full px-5 py-3 bg-teal-500 text-gray-950 font-black rounded-xl text-xs uppercase tracking-widest hover:scale-[1.02] transition-all"
          >
            Request Growth Call
          </button>
        </form>
      ) : (
        <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-xs text-emerald-200">
          Shukriya {form.name || 'Business Owner'}! LEEILA team aapko 24 hours ke andar growth call ke liye reach out karegi.
        </div>
      )}
    </div>
  );
};

export default LeadQualificationForm;
