import React from 'react';
import { MapPin, Navigation, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';
import { NearbyCityLink } from '../types/pseo';

interface NearbyCitiesWidgetProps {
  currentCityName: string;
  categoryName: string;
  nearbyCities: NearbyCityLink[];
  onNavigate: (categorySlug: string, stateSlug: string, citySlug: string) => void;
}

export const NearbyCitiesWidget: React.FC<NearbyCitiesWidgetProps> = ({
  currentCityName,
  categoryName,
  nearbyCities,
  onNavigate
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
      {/* Subtle Glow Accent */}
      <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all"></div>

      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-indigo-950 border border-indigo-800/80 rounded-lg">
            <Compass className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-100 text-sm flex items-center gap-1.5">
              Geographic Proximity Engine
              <span className="text-[10px] font-mono font-normal bg-indigo-950 text-indigo-300 border border-indigo-800 px-1.5 py-0.5 rounded">
                Haversine Spatial
              </span>
            </h3>
            <p className="text-xs text-slate-400">Nearby {categoryName} within regional radius of {currentCityName}</p>
          </div>
        </div>

        <span className="text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded hidden sm:inline-block">
          {nearbyCities.length} Nearest Nodes
        </span>
      </div>

      {/* City Mesh Links Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {nearbyCities.map((item) => (
          <div
            key={item.city.id}
            onClick={() => onNavigate(item.city.stateSlug, item.city.stateSlug, item.city.slug)}
            className="p-3 bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800/80 hover:border-indigo-500/50 rounded-lg cursor-pointer transition-all flex items-center justify-between group/card"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-slate-900 border border-slate-700 flex items-center justify-center text-slate-400 group-hover/card:text-indigo-400 group-hover/card:border-indigo-500/50">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="font-medium text-xs text-slate-200 group-hover/card:text-indigo-300 transition-colors">
                  {categoryName} in {item.city.name}
                </p>
                <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono mt-0.5">
                  <span className="text-indigo-400">{item.distanceMiles} miles away</span>
                  <span>•</span>
                  <span>Pop. {item.city.population.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover/card:text-indigo-400 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-all shrink-0" />
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1 text-slate-400">
          <Navigation className="w-3 h-3 text-indigo-400" />
          Spatial distance calculated via Haversine great-circle formula
        </span>
        <span className="text-indigo-400 font-mono font-medium hover:underline cursor-pointer">
          Proximity Radius &rarr;
        </span>
      </div>
    </div>
  );
};
