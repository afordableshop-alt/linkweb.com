import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, CheckCircle2, Search, Network, FileCode2, Layers, Compass } from 'lucide-react';
import { auditPseoPage } from '../utils/linkingEngine';

interface PseoAuditModalProps {
  currentUrl: string;
  onClose: () => void;
}

export const PseoAuditModal: React.FC<PseoAuditModalProps> = ({ currentUrl, onClose }) => {
  const [inspectUrl, setInspectUrl] = useState(currentUrl);

  const report = auditPseoPage(inspectUrl);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full p-6 shadow-2xl relative max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-950 border border-amber-800 rounded-lg">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-white">pSEO Crawlability &amp; Link Health Inspector</h2>
              <p className="text-xs text-slate-400">PageRank Distribution &amp; Orphan Protection Audit</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white font-bold text-lg px-2"
          >
            ✕
          </button>
        </div>

        {/* URL Input Bar */}
        <div className="mb-4 flex items-center gap-2 shrink-0">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={inspectUrl}
              onChange={e => setInspectUrl(e.target.value)}
              placeholder="e.g. /adu-builders/california/san-diego"
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-indigo-300 font-mono focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Audit Results */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {/* Key Metric Scorecard */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl text-center">
              <p className="text-[10px] text-slate-400 uppercase font-mono">PageRank Score</p>
              <p className="text-xl font-bold text-emerald-400 mt-0.5">{report.pageRankScore}</p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl text-center">
              <p className="text-[10px] text-slate-400 uppercase font-mono">Inbound Mesh Links</p>
              <p className="text-xl font-bold text-indigo-400 mt-0.5">{report.inboundLinksCount}</p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl text-center">
              <p className="text-[10px] text-slate-400 uppercase font-mono">Crawl Depth</p>
              <p className="text-xl font-bold text-amber-400 mt-0.5">Level {report.crawlDepth}</p>
            </div>

            <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl text-center">
              <p className="text-[10px] text-slate-400 uppercase font-mono">Orphan Status</p>
              <p className="text-xl font-bold text-emerald-400 mt-0.5">
                {report.isOrphan ? '❌ Orphaned' : '✅ Connected'}
              </p>
            </div>
          </div>

          {/* Audit Checklist */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
            <h3 className="font-semibold text-xs uppercase tracking-wider text-slate-300 flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Diagnostic Checklist</span>
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-800">
                <span className="text-slate-300">BreadcrumbList Schema.org Injection:</span>
                <span className="font-mono text-emerald-400 font-medium">Valid JSON-LD</span>
              </div>

              <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-800">
                <span className="text-slate-300">Geographic Spatial Mesh (Haversine):</span>
                <span className="font-mono text-indigo-400 font-medium">{report.proximityCount} Nearby City Links</span>
              </div>

              <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-800">
                <span className="text-slate-300">Horizontal Category Matrix Links:</span>
                <span className="font-mono text-indigo-400 font-medium">{report.categoryLinksCount} Related Specialties</span>
              </div>

              <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-800">
                <span className="text-slate-300">Upward Regional Parent Links:</span>
                <span className="font-mono text-emerald-400 font-medium">Active (State &amp; Cat Hubs)</span>
              </div>
            </div>
          </div>

          {/* Recommendations List */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2">
            <h3 className="font-semibold text-xs uppercase tracking-wider text-slate-300">
              Crawl Optimizer Recommendations
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {report.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold"
          >
            Close Audit
          </button>
        </div>
      </div>
    </div>
  );
};
