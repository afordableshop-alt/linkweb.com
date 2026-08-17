import React from 'react';
import { Layers, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { RelatedSpecialtyLink } from '../types/pseo';

interface RelatedSpecialtiesWidgetProps {
  currentCityName: string;
  currentStateSlug: string;
  currentCitySlug: string;
  relatedSpecialties: RelatedSpecialtyLink[];
  onNavigate: (categorySlug: string, stateSlug: string, citySlug: string) => void;
}

export const RelatedSpecialtiesWidget: React.FC<RelatedSpecialtiesWidgetProps> = ({
  currentCityName,
  currentStateSlug,
  currentCitySlug,
  relatedSpecialties,
  onNavigate
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
      {/* Subtle Glow Accent */}
      <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all"></div>

      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-emerald-950 border border-emerald-800/80 rounded-lg">
            <Layers className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-100 text-sm flex items-center gap-1.5">
              Category Matrix System
              <span className="text-[10px] font-mono font-normal bg-emerald-950 text-emerald-300 border border-emerald-800 px-1.5 py-0.5 rounded">
                Horizontal Web Mesh
              </span>
            </h3>
            <p className="text-xs text-slate-400">Alternative construction &amp; home services in {currentCityName}</p>
          </div>
        </div>

        <span className="text-xs font-mono text-indigo-400 bg-indigo-950/60 border border-indigo-800/60 px-2 py-0.5 rounded hidden sm:inline-block">
          Cross-Vertical Mesh
        </span>
      </div>

      {/* Specialty Matrix Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {relatedSpecialties.map((item) => (
          <div
            key={item.category.id}
            onClick={() => onNavigate(item.category.slug, currentStateSlug, currentCitySlug)}
            className="p-3 bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800/80 hover:border-emerald-500/50 rounded-lg cursor-pointer transition-all flex items-center justify-between group/card"
          >
            <div>
              <div className="flex items-center gap-2">
                <p className="font-medium text-xs text-slate-200 group-hover/card:text-emerald-300 transition-colors">
                  {item.category.name} in {currentCityName}
                </p>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                {item.category.description}
              </p>
              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono mt-1">
                <span>Avg: {item.category.avgCostRange}</span>
              </div>
            </div>

            <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover/card:text-emerald-400 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-all shrink-0" />
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1 text-slate-400">
          <Sparkles className="w-3 h-3 text-emerald-400" />
          Eliminates category silos by linking related verticals in the same market
        </span>
        <span className="text-emerald-400 font-mono font-medium hover:underline cursor-pointer">
          Category Web &rarr;
        </span>
      </div>
    </div>
  );
};
