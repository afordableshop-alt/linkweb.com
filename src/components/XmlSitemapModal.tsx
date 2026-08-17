import React, { useState } from 'react';
import { FileCode2, Copy, Download, Check, Search, Globe, Code } from 'lucide-react';
import { generateXmlSitemaps } from '../utils/linkingEngine';

interface XmlSitemapModalProps {
  onClose: () => void;
}

export const XmlSitemapModal: React.FC<XmlSitemapModalProps> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);
  const [filterText, setFilterText] = useState('');

  const { indexXml, pages } = generateXmlSitemaps();

  const handleCopy = () => {
    navigator.clipboard.writeText(indexXml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([indexXml], { type: 'application/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sitemap.xml';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filteredPages = pages.filter(p =>
    p.loc.toLowerCase().includes(filterText.toLowerCase()) ||
    p.title.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-4xl w-full p-6 shadow-2xl relative max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-950 border border-indigo-800 rounded-lg">
              <FileCode2 className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-white">Auto-Generated XML Sitemap Engine</h2>
              <p className="text-xs text-slate-400">Total Programmatic Indexed Pages: {pages.length} URLs</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
              <span>{copied ? 'Copied XML' : 'Copy XML'}</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download sitemap.xml</span>
            </button>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white font-bold text-lg px-2"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-4 relative shrink-0">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={filterText}
            onChange={e => setFilterText(e.target.value)}
            placeholder="Filter sitemap URLs..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* XML Code / URL Table */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {/* XML Raw Block */}
          <div className="bg-slate-950 border border-slate-800 rounded-lg p-4 font-mono text-xs text-emerald-400 overflow-x-auto max-h-64 shadow-inner">
            <pre>{indexXml}</pre>
          </div>

          {/* Structured URL Table */}
          <div className="border border-slate-800 rounded-lg overflow-hidden bg-slate-950/60">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900 border-b border-slate-800 text-[11px] font-mono text-slate-400 uppercase">
                <tr>
                  <th className="p-2.5">Location (URL)</th>
                  <th className="p-2.5">Title</th>
                  <th className="p-2.5">Priority</th>
                  <th className="p-2.5">Change Freq</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-mono text-[11px]">
                {filteredPages.slice(0, 25).map((page, idx) => (
                  <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                    <td className="p-2.5 text-indigo-300 truncate max-w-xs">{page.loc}</td>
                    <td className="p-2.5 text-slate-200">{page.title}</td>
                    <td className="p-2.5 text-emerald-400">{page.priority.toFixed(1)}</td>
                    <td className="p-2.5 text-slate-400">{page.changefreq}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400 shrink-0">
          <span>Formatted according to Sitemaps.org Protocol v0.9</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
