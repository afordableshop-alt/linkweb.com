import React from 'react';
import { Network, Globe, ShieldCheck, MapPin, Layers, Sparkles } from 'lucide-react';
import { CATEGORIES, STATES, CITIES } from '../data/pseoData';

interface FooterDirectoryProps {
  onNavigate: (categorySlug: string, stateSlug?: string, citySlug?: string) => void;
  onOpenSitemap: () => void;
  onOpenGraph: () => void;
  onOpenAudit: () => void;
}

export const FooterDirectory: React.FC<FooterDirectoryProps> = ({
  onNavigate,
  onOpenSitemap,
  onOpenGraph,
  onOpenAudit
}) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs py-12 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Directory Matrix Introduction */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-800/80">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Network className="w-5 h-5 text-indigo-400" />
              <h2 className="font-bold text-base text-white">Programmatic SEO Footer Directory</h2>
              <span className="text-[10px] font-mono bg-indigo-950 text-indigo-300 border border-indigo-800 px-2 py-0.5 rounded">
                Spider Mesh
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-2xl">
              This site-wide HTML directory matrix provides full crawler discoverability across every regional hub, category, and leaf node to guarantee zero orphan pages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenSitemap}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 rounded-lg font-mono text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>XML Sitemap Index</span>
            </button>
            <button
              onClick={onOpenGraph}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 rounded-lg font-mono text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Network className="w-3.5 h-3.5 text-emerald-400" />
              <span>Visual Link Mesh</span>
            </button>
            <button
              onClick={onOpenAudit}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 rounded-lg font-mono text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Crawler Audit</span>
            </button>
          </div>
        </div>

        {/* Multi-Column Link Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1: Primary Categories */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-200 text-xs uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800/80 pb-2">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>National Categories</span>
            </h3>
            <ul className="space-y-2">
              {CATEGORIES.map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => onNavigate(cat.slug)}
                    className="text-slate-400 hover:text-indigo-300 transition-colors cursor-pointer text-left font-medium block"
                  >
                    {cat.name} Directory &rarr;
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: California Hubs */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-200 text-xs uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800/80 pb-2">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>California Locations</span>
            </h3>
            <ul className="space-y-2">
              {CITIES.filter(c => c.stateSlug === 'california').slice(0, 7).map(city => (
                <li key={city.id}>
                  <button
                    onClick={() => onNavigate('adu-builders', 'california', city.slug)}
                    className="text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer text-left block"
                  >
                    ADU Builders in {city.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Texas & Florida Hubs */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-200 text-xs uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800/80 pb-2">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>TX &amp; FL Regional Nodes</span>
            </h3>
            <ul className="space-y-2">
              {CITIES.filter(c => c.stateSlug !== 'california').map(city => (
                <li key={city.id}>
                  <button
                    onClick={() => onNavigate('adu-builders', city.stateSlug, city.slug)}
                    className="text-slate-400 hover:text-amber-300 transition-colors cursor-pointer text-left block"
                  >
                    ADU Builders in {city.name}, {city.stateSlug === 'texas' ? 'TX' : 'FL'}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Cross-Category Matrix */}
          <div className="space-y-3">
            <h3 className="font-semibold text-slate-200 text-xs uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800/80 pb-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>San Diego Specialties</span>
            </h3>
            <ul className="space-y-2">
              {CATEGORIES.map(cat => (
                <li key={`sd-${cat.id}`}>
                  <button
                    onClick={() => onNavigate(cat.slug, 'california', 'san-diego')}
                    className="text-slate-400 hover:text-indigo-300 transition-colors cursor-pointer text-left block"
                  >
                    {cat.name} in San Diego
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & SEO Metadata */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 font-mono text-[11px]">
          <p>© 2026 Interconnected Internal Link Web Architecture. Designed for Programmatic SEO Excellence.</p>
          <div className="flex items-center gap-4">
            <span>PageRank Distribution: Balanced</span>
            <span>•</span>
            <span>JSON-LD Schema: Valid</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
