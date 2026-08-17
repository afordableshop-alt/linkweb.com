import React, { useState } from 'react';
import { Network, Search, FileCode2, ShieldCheck, MapPin, Layers, Compass, CheckCircle2 } from 'lucide-react';
import { CATEGORIES, STATES, CITIES } from '../data/pseoData';

interface HeaderProps {
  currentCategorySlug: string;
  currentStateSlug: string;
  currentCitySlug: string;
  onNavigate: (categorySlug: string, stateSlug: string, citySlug: string) => void;
  onOpenSitemap: () => void;
  onOpenGraph: () => void;
  onOpenAudit: () => void;
  onOpenDistanceCalc: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentCategorySlug,
  currentStateSlug,
  currentCitySlug,
  onNavigate,
  onOpenSitemap,
  onOpenGraph,
  onOpenAudit,
  onOpenDistanceCalc
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  // Search filter
  const matchingCities = CITIES.filter(
    c =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.county.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  const currentCategory = CATEGORIES.find(c => c.slug === currentCategorySlug) || CATEGORIES[0];
  const currentState = STATES.find(s => s.slug === currentStateSlug) || STATES[0];
  const currentCity = CITIES.find(c => c.slug === currentCitySlug) || CITIES[0];

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-slate-100 shadow-md">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 px-4 py-1.5 text-xs border-b border-indigo-900/50 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-indigo-300 font-medium">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Programmatic SEO Internal Link Web Engine</span>
          <span className="hidden sm:inline-block text-slate-500">•</span>
          <span className="hidden sm:inline text-slate-400">Haversine Spatial Proximity &amp; Category Matrix Enabled</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSitemap}
            className="flex items-center gap-1 hover:text-indigo-300 transition-colors cursor-pointer"
            title="View Auto-Generated XML Sitemaps"
          >
            <FileCode2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>sitemap.xml</span>
          </button>
          <span className="text-slate-700">|</span>
          <button
            onClick={onOpenGraph}
            className="flex items-center gap-1 hover:text-indigo-300 transition-colors cursor-pointer"
            title="Visual Network Graph"
          >
            <Network className="w-3.5 h-3.5 text-emerald-400" />
            <span>Link Mesh Graph</span>
          </button>
          <span className="text-slate-700">|</span>
          <button
            onClick={onOpenAudit}
            className="flex items-center gap-1 hover:text-indigo-300 transition-colors cursor-pointer"
            title="Inspect Page pSEO Health"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            <span>pSEO Audit</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div
            onClick={() => onNavigate('adu-builders', 'california', 'san-diego')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="p-2 bg-indigo-600/20 border border-indigo-500/30 rounded-lg group-hover:bg-indigo-600/30 transition-all">
              <Network className="w-6 h-6 text-indigo-400 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <div className="font-bold text-lg leading-none tracking-tight flex items-center gap-1.5 text-white">
                LinkWeb <span className="text-indigo-400 text-xs px-1.5 py-0.5 bg-indigo-950 border border-indigo-800 rounded">pSEO</span>
              </div>
              <p className="text-[11px] text-slate-400 font-normal">Interconnected PageRank Safety Net</p>
            </div>
          </div>

          {/* Quick Selectors & Search */}
          <div className="hidden md:flex items-center gap-3 flex-1 max-w-2xl mx-4">
            {/* Category Dropdown */}
            <div className="relative flex-1">
              <label className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-0.5 block">Category</label>
              <select
                value={currentCategorySlug}
                onChange={(e) => onNavigate(e.target.value, currentStateSlug, currentCitySlug)}
                className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* State Dropdown */}
            <div className="relative w-36">
              <label className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-0.5 block">State</label>
              <select
                value={currentStateSlug}
                onChange={(e) => {
                  const newStateSlug = e.target.value;
                  const firstCityInState = CITIES.find(c => c.stateSlug === newStateSlug) || CITIES[0];
                  onNavigate(currentCategorySlug, newStateSlug, firstCityInState.slug);
                }}
                className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {STATES.map(st => (
                  <option key={st.id} value={st.slug}>
                    {st.name} ({st.code})
                  </option>
                ))}
              </select>
            </div>

            {/* City Dropdown */}
            <div className="relative flex-1">
              <label className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold mb-0.5 block">City Location</label>
              <select
                value={currentCitySlug}
                onChange={(e) => onNavigate(currentCategorySlug, currentStateSlug, e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                {CITIES.filter(c => c.stateSlug === currentStateSlug).map(city => (
                  <option key={city.id} value={city.slug}>
                    {city.name} {city.isMajorHub ? '★ Hub' : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenDistanceCalc}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Spatial Proximity Haversine Calculator"
            >
              <Compass className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden lg:inline">Distance Engine</span>
            </button>

            <button
              onClick={onOpenGraph}
              className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Network className="w-4 h-4" />
              <span>Inspect Link Web</span>
            </button>
          </div>
        </div>

        {/* Mobile Quick Selector */}
        <div className="md:hidden py-2 border-t border-slate-800 grid grid-cols-3 gap-2 pb-3">
          <select
            value={currentCategorySlug}
            onChange={(e) => onNavigate(e.target.value, currentStateSlug, currentCitySlug)}
            className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200"
          >
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.slug}>{cat.name}</option>
            ))}
          </select>

          <select
            value={currentStateSlug}
            onChange={(e) => {
              const newState = e.target.value;
              const firstCity = CITIES.find(c => c.stateSlug === newState) || CITIES[0];
              onNavigate(currentCategorySlug, newState, firstCity.slug);
            }}
            className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200"
          >
            {STATES.map(st => (
              <option key={st.id} value={st.slug}>{st.code}</option>
            ))}
          </select>

          <select
            value={currentCitySlug}
            onChange={(e) => onNavigate(currentCategorySlug, currentStateSlug, e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200"
          >
            {CITIES.filter(c => c.stateSlug === currentStateSlug).map(city => (
              <option key={city.id} value={city.slug}>{city.name}</option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};
