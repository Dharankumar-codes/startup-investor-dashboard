import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlusCircle, FiDollarSign, FiTag, FiMapPin, FiLayers, FiCheckCircle } from 'react-icons/fi';
import { useAppData } from '../../context/AppDataContext';
import { CATEGORIES, STAGES } from '../../data/startups';
import Toast from '../../components/common/Toast';

export default function CreateStartup() {
  const { addStartup } = useAppData();
  const navigate = useNavigate();
  const [toastMsg, setToastMsg] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: 'AI & Machine Learning',
    tagline: '',
    description: '',
    location: 'San Francisco, CA',
    founded: '2023',
    stage: 'Series A',
    fundingValue: '10000000',
    fundingTarget: '15000000',
    valuationValue: '45000000',
    revenueValue: '3500000',
    growthValue: '210',
    employees: '25',
    businessModel: 'B2B Enterprise SaaS subscription model.',
    problem: 'Manual back-office workflow bottlenecks causing decision latency.',
    solution: 'Sub-second autonomous AI agent orchestration platform.',
    marketSize: '$85B Addressable Global Market',
    traction: '35 Enterprise customers with 140% net revenue retention.',
    website: 'https://example.com'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newStartup = addStartup(formData);
    setToastMsg(`Startup profile for ${newStartup.name} published successfully!`);
    setTimeout(() => {
      navigate(`/startup/${newStartup.id}`);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      <Toast message={toastMsg} onClose={() => setToastMsg('')} />

      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-extrabold">
          <FiPlusCircle className="w-4 h-4" />
          <span>Founder Startup Onboarding</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Publish Your Startup Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Create your institutional pitch memorandum to attract venture capital investors.
        </p>
      </div>

      {/* Onboarding Form */}
      <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-800 space-y-6 text-xs">
        
        {/* Core Info */}
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 border-b border-slate-800 pb-2">
            1. Company General Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Startup Name *</label>
              <input
                type="text"
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. ApexAI Labs"
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Industry Sector *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white cursor-pointer"
              >
                {CATEGORIES.filter(c => c !== 'All Categories').map(cat => (
                  <option key={cat} value={cat} className="bg-slate-900">{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-400 uppercase mb-1">One-Line Tagline *</label>
            <input
              type="text"
              required
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              placeholder="e.g. Autonomous LLM infrastructure for enterprise workflows"
              className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-400 uppercase mb-1">Executive Summary / Full Description *</label>
            <textarea
              rows={3}
              required
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide a compelling overview of your platform architecture..."
              className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
            />
          </div>
        </div>

        {/* Financial & Round Metrics */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 border-b border-slate-800 pb-2">
            2. Funding & Valuation Metrics
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Current Round Stage</label>
              <select
                name="stage"
                value={formData.stage}
                onChange={handleChange}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white cursor-pointer"
              >
                {STAGES.filter(s => s !== 'All Stages').map(s => (
                  <option key={s} value={s} className="bg-slate-900">{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Total Funding Raised ($)</label>
              <input
                type="number"
                name="fundingValue"
                value={formData.fundingValue}
                onChange={handleChange}
                placeholder="10000000"
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Post-Money Valuation ($)</label>
              <input
                type="number"
                name="valuationValue"
                value={formData.valuationValue}
                onChange={handleChange}
                placeholder="45000000"
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Current ARR Run-Rate ($)</label>
              <input
                type="number"
                name="revenueValue"
                value={formData.revenueValue}
                onChange={handleChange}
                placeholder="3500000"
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">YoY Growth (%)</label>
              <input
                type="number"
                name="growthValue"
                value={formData.growthValue}
                onChange={handleChange}
                placeholder="210"
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Team Size (Employees)</label>
              <input
                type="number"
                name="employees"
                value={formData.employees}
                onChange={handleChange}
                placeholder="25"
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
          </div>
        </div>

        {/* Pitch Details */}
        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-400 border-b border-slate-800 pb-2">
            3. Pitch Memorandum Highlights
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Market Problem Statement</label>
              <textarea
                rows={2}
                name="problem"
                value={formData.problem}
                onChange={handleChange}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Product Solution</label>
              <textarea
                rows={2}
                name="solution"
                value={formData.solution}
                onChange={handleChange}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Business Model</label>
              <input
                type="text"
                name="businessModel"
                value={formData.businessModel}
                onChange={handleChange}
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-400 uppercase mb-1">Company Website URL</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={handleChange}
                placeholder="https://mycompany.com"
                className="w-full p-3 rounded-xl glass-input text-xs font-medium text-white"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-sm shadow-xl shadow-emerald-500/20"
          >
            <FiCheckCircle className="w-5 h-5" />
            <span>Publish Startup Profile</span>
          </button>
        </div>

      </form>
    </div>
  );
}
