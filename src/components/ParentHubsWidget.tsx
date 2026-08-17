import React from 'react';
import { Network, ArrowUpRight, GitFork, ShieldCheck, ArrowUpCircle } from 'lucide-react';
import { HubLink } from '../types/pseo';

interface ParentHubsWidgetProps {
  categoryName: string;
  stateName: string;
  categorySlug: string;
  stateSlug: string;
  parentHubs: HubLink[];
  onNavigate: (categorySlug: string, stateSlug?: string, citySlug?: string) => void;
}

export const ParentHubsWidget: React.FC<ParentHubsWidgetProps> = ({
  categoryName,
  stateName,
  categorySlug,
  stateSlug,
  parentHubs,
  onNavigate
}) => {
  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-all">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-amber-950 border border-amber-800/80 rounded-lg">
            <GitFork className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-100 text-sm flex items-center gap-1.5">
              Upward &amp; Downward Link Flow
              <span className="text-[10px] font-mono font-normal bg-amber-950 text-amber-300 border border-amber-800 px-1.5 py-0.5 rounded">
                2-Way Crawlability
              </span>
            </h3>
            <p className="text-xs text-slate-400">Parent directory hubs &amp; regional umbrella authority nodes</p>
          </div>
        </div>

        <span className="text-xs font-mono text-amber-400 bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded hidden sm:inline-block">
          Zero Orphan Leaf
        </span>
      </div>

      {/* Hub Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {parentHubs.map((hub) => (
          <div
            key={hub.url}
            onClick={() => {
              if (hub.type === 'state-hub') {
                onNavigate(categorySlug, stateSlug);
              } else if (hub.type === 'category-hub') {
                onNavigate(categorySlug);
              } else {
                onNavigate('adu-builders', 'california', 'san-diego');
              }
            }}
            className="p-3 bg-slate-950/60 hover:bg-slate-800/80 border border-slate-800/80 hover:border-amber-500/50 rounded-lg cursor-pointer transition-all flex flex-col justify-between group/card"
          >
            <div>
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-900/60">
                  {hub.badge}
                </span>
                <ArrowUpCircle className="w-3.5 h-3.5 text-amber-400 group-hover/card:scale-110 transition-transform" />
              </div>
              <p className="font-medium text-xs text-slate-200 group-hover/card:text-amber-300 transition-colors">
                {hub.title}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <span>Passes PageRank</span>
              <span className="text-amber-400 font-bold">&uarr; Upward</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
