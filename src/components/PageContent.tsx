import React, { useState } from 'react';
import { Building2, ShieldCheck, DollarSign, Clock, Star, Phone, CheckCircle2, ChevronDown, ChevronUp, MapPin, Sparkles, Send } from 'lucide-react';
import { ServicePage, Category, State, City } from '../types/pseo';

interface PageContentProps {
  servicePage: ServicePage;
  category: Category;
  state: State;
  city: City;
}

export const PageContent: React.FC<PageContentProps> = ({
  servicePage,
  category,
  state,
  city
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSubmitted(true);
    setTimeout(() => {
      setQuoteSubmitted(false);
      setShowQuoteModal(false);
    }, 2500);
  };

  return (
    <article className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-950/80 border border-indigo-800 rounded-full text-indigo-300 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Programmatic Directory Node #{servicePage.id}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {servicePage.content.heroHeading}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {servicePage.content.heroSubheading}
          </p>

          {/* Key Facts Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                <span>Est. Local Range</span>
              </div>
              <p className="font-semibold text-sm text-slate-100">{category.avgCostRange}</p>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Avg Turnaround</span>
              </div>
              <p className="font-semibold text-sm text-slate-100">{category.typicalDuration}</p>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>User Rating</span>
              </div>
              <p className="font-semibold text-sm text-slate-100">{servicePage.rating} / 5.0 ({servicePage.reviewCount})</p>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl">
              <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                <span>Jurisdiction</span>
              </div>
              <p className="font-semibold text-sm text-slate-100">{city.county}</p>
            </div>
          </div>

          <div className="pt-3">
            <button
              onClick={() => setShowQuoteModal(true)}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl text-sm shadow-lg shadow-indigo-600/30 transition-all cursor-pointer flex items-center gap-2"
            >
              <Building2 className="w-4 h-4" />
              <span>Get Free {city.name} Project Consultation &amp; Quotes</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Overview & Regulations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Overview Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm space-y-3">
          <h2 className="font-bold text-lg text-slate-100 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-400" />
            <span>Local Market Overview</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {servicePage.content.overview}
          </p>

          <div className="pt-2 space-y-2">
            <p className="text-xs font-semibold text-slate-200">Key Regional Advantages:</p>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {servicePage.content.keyBenefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Local Regulations Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm space-y-3">
          <h2 className="font-bold text-lg text-slate-100 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>{city.name} Zoning &amp; Permits</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {servicePage.content.localRegulations}
          </p>

          <div className="p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs space-y-1">
            <div className="flex items-center justify-between text-slate-300 font-medium">
              <span>Jurisdictional Office:</span>
              <span className="text-indigo-400">{city.name} Building Dept</span>
            </div>
            <div className="flex items-center justify-between text-slate-300 font-medium">
              <span>State Standards:</span>
              <span className="text-indigo-400">{state.name} Title 24 Code</span>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Local Contractor Profiles */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-lg text-slate-100 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
              <span>Verified {category.name} in {city.name}</span>
            </h2>
            <p className="text-xs text-slate-400">Pre-screened contractors with active {state.code} licenses</p>
          </div>
          <span className="text-xs font-mono text-emerald-400 bg-emerald-950 border border-emerald-800 px-2.5 py-1 rounded">
            Verified {state.code} Directory
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {servicePage.content.contractors.map((c, idx) => (
            <div key={idx} className="bg-slate-950 border border-slate-800 rounded-lg p-4 space-y-2 relative group hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-indigo-300 bg-indigo-950 border border-indigo-800 px-2 py-0.5 rounded">
                  {c.badge}
                </span>
                <div className="flex items-center gap-1 text-xs text-amber-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{c.rating} ({c.reviewsCount})</span>
                </div>
              </div>

              <h3 className="font-semibold text-sm text-slate-100 group-hover:text-indigo-300 transition-colors">
                {c.name}
              </h3>

              <div className="text-xs text-slate-400 space-y-1 font-mono">
                <p className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-500" />
                  <span>{c.address}</span>
                </p>
                <p className="flex items-center gap-1 text-slate-300">
                  <Phone className="w-3 h-3 text-indigo-400" />
                  <span>{c.phone}</span>
                </p>
              </div>

              <button
                onClick={() => setShowQuoteModal(true)}
                className="w-full mt-2 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-medium rounded transition-colors cursor-pointer"
              >
                Request Quote
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Dynamic Localized FAQ Accordion */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm space-y-4">
        <h2 className="font-bold text-lg text-slate-100 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-400" />
          <span>Frequently Asked Questions ({city.name})</span>
        </h2>

        <div className="space-y-3">
          {servicePage.content.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-800 rounded-lg overflow-hidden bg-slate-950/60"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-4 py-3 text-left font-medium text-xs sm:text-sm text-slate-200 flex items-center justify-between gap-3 hover:bg-slate-900/80 transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-indigo-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-4 pb-3 pt-1 text-xs text-slate-300 border-t border-slate-800/80 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Quote Request Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
              <h3 className="font-bold text-lg text-white">Request Free Consultation ({city.name})</h3>
              <button
                onClick={() => setShowQuoteModal(false)}
                className="text-slate-400 hover:text-white font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {quoteSubmitted ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-950 border border-emerald-800 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg text-white">Request Received!</h4>
                <p className="text-xs text-slate-300">
                  A certified local {category.name} specialist in {city.name} will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-3">
                <div>
                  <label className="text-xs font-medium text-slate-300 block mb-1">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="Jane Doe"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-300 block mb-1">Email Address</label>
                  <input
                    required
                    type="email"
                    placeholder="jane@example.com"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-300 block mb-1">Phone Number</label>
                  <input
                    required
                    type="tel"
                    placeholder="(619) 555-0199"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-300 block mb-1">Project Details</label>
                  <textarea
                    rows={3}
                    placeholder={`Describe your ${category.name} project in ${city.name}...`}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg shadow-md transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Local Quote Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </article>
  );
};
