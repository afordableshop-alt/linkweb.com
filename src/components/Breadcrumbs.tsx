import React, { useState } from 'react';
import { ChevronRight, Home, Code2, Check, Copy, FileText, CheckCircle2 } from 'lucide-react';
import { BreadcrumbItem } from '../types/pseo';
import { generateBreadcrumbJsonLd } from '../utils/linkingEngine';

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  currentCategorySlug: string;
  currentStateSlug: string;
  currentCitySlug: string;
  onNavigate: (categorySlug: string, stateSlug?: string, citySlug?: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  currentCategorySlug,
  currentStateSlug,
  currentCitySlug,
  onNavigate
}) => {
  const [showJsonLdModal, setShowJsonLdModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const jsonLdCode = generateBreadcrumbJsonLd(items);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonLdCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleBreadcrumbClick = (item: BreadcrumbItem) => {
    if (item.position === 1) {
      // Home
      onNavigate(currentCategorySlug, currentStateSlug, currentCitySlug);
    } else if (item.position === 2) {
      // Category level
      onNavigate(currentCategorySlug);
    } else if (item.position === 3) {
      // Category + State level
      onNavigate(currentCategorySlug, currentStateSlug);
    } else if (item.position === 4) {
      // Category + State + City level
      onNavigate(currentCategorySlug, currentStateSlug, currentCitySlug);
    }
  };

  return (
    <div className="bg-slate-900/80 border-b border-slate-800 backdrop-blur-sm sticky top-16 z-30 py-2.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 flex-wrap overflow-x-auto text-slate-300">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <React.Fragment key={item.position}>
                {index > 0 && (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                )}
                {index === 0 ? (
                  <button
                    onClick={() => handleBreadcrumbClick(item)}
                    className="flex items-center gap-1 font-medium text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer"
                  >
                    <Home className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{item.label}</span>
                  </button>
                ) : isLast ? (
                  <span className="font-semibold text-indigo-300 bg-indigo-950/60 border border-indigo-800/60 px-2 py-0.5 rounded">
                    {item.label}
                  </span>
                ) : (
                  <button
                    onClick={() => handleBreadcrumbClick(item)}
                    className="font-medium text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        {/* JSON-LD Schema Inspector Button */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden md:inline-flex items-center gap-1 text-[11px] text-emerald-400 font-mono bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            BreadcrumbList Schema.org JSON-LD Active
          </span>

          <button
            onClick={() => setShowJsonLdModal(true)}
            className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-md transition-colors cursor-pointer text-xs font-mono"
            title="Inspect Schema.org JSON-LD Markup"
          >
            <Code2 className="w-3.5 h-3.5 text-indigo-400" />
            <span>JSON-LD Schema</span>
          </button>
        </div>
      </div>

      {/* JSON-LD Modal */}
      {showJsonLdModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-xl max-w-2xl w-full p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-indigo-400" />
                <h3 className="font-semibold text-lg text-white">Schema.org BreadcrumbList JSON-LD</h3>
              </div>
              <button
                onClick={() => setShowJsonLdModal(false)}
                className="text-slate-400 hover:text-white font-bold text-lg px-2"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-3">
              This structured data script is dynamically injected into the <code className="text-indigo-300 font-mono">&lt;head&gt;</code> of the page to allow Googlebot and search engines to parse structural breadcrumb hierarchies.
            </p>

            <div className="relative bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-xs text-emerald-400 overflow-x-auto max-h-80">
              <button
                onClick={handleCopy}
                className="absolute top-3 right-3 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded text-xs flex items-center gap-1 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <pre>{jsonLdCode}</pre>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setShowJsonLdModal(false)}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-lg"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
