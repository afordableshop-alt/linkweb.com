import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Breadcrumbs } from './components/Breadcrumbs';
import { PageContent } from './components/PageContent';
import { NearbyCitiesWidget } from './components/NearbyCitiesWidget';
import { RelatedSpecialtiesWidget } from './components/RelatedSpecialtiesWidget';
import { ParentHubsWidget } from './components/ParentHubsWidget';
import { FooterDirectory } from './components/FooterDirectory';
import { LinkMeshGraphVisualizer } from './components/LinkMeshGraphVisualizer';
import { XmlSitemapModal } from './components/XmlSitemapModal';
import { PseoAuditModal } from './components/PseoAuditModal';
import { CityDistanceCalculatorModal } from './components/CityDistanceCalculatorModal';

import { CATEGORIES, STATES, CITIES, getOrCreateServicePage } from './data/pseoData';
import { getBreadcrumbs, getInternalLinkMesh, generateBreadcrumbJsonLd } from './utils/linkingEngine';

export default function App() {
  // Navigation Route State
  const [categorySlug, setCategorySlug] = useState('adu-builders');
  const [stateSlug, setStateSlug] = useState('california');
  const [citySlug, setCitySlug] = useState('san-diego');

  // Modals
  const [showXmlSitemap, setShowXmlSitemap] = useState(false);
  const [showGraphVisualizer, setShowGraphVisualizer] = useState(false);
  const [showAuditModal, setShowAuditModal] = useState(false);
  const [showDistanceCalc, setShowDistanceCalc] = useState(false);

  // Sync hash/URL on route changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        const parts = hash.split('/').filter(Boolean);
        if (parts[0]) setCategorySlug(parts[0]);
        if (parts[1]) setStateSlug(parts[1]);
        if (parts[2]) setCitySlug(parts[2]);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (catSlug: string, stSlug?: string, ctSlug?: string) => {
    const nextCat = catSlug || categorySlug;
    const nextState = stSlug || stateSlug;
    
    // If city is omitted, default to first city in state
    let nextCity = ctSlug;
    if (!nextCity) {
      const cityInState = CITIES.find(c => c.stateSlug === nextState);
      nextCity = cityInState ? cityInState.slug : 'san-diego';
    }

    setCategorySlug(nextCat);
    setStateSlug(nextState);
    setCitySlug(nextCity);

    // Update URL hash for link bookmarking
    window.location.hash = `/${nextCat}/${nextState}/${nextCity}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const category = CATEGORIES.find(c => c.slug === categorySlug) || CATEGORIES[0];
  const state = STATES.find(s => s.slug === stateSlug) || STATES[0];
  const city = CITIES.find(c => c.slug === citySlug) || CITIES[0];

  const servicePage = getOrCreateServicePage(categorySlug, stateSlug, citySlug);
  const breadcrumbs = getBreadcrumbs(categorySlug, stateSlug, citySlug);
  const linkMesh = getInternalLinkMesh(categorySlug, stateSlug, citySlug);
  const breadcrumbJsonLd = generateBreadcrumbJsonLd(breadcrumbs);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-indigo-500 selection:text-white flex flex-col">
      {/* Inject BreadcrumbList JSON-LD into Head via script tag */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

      {/* Header */}
      <Header
        currentCategorySlug={categorySlug}
        currentStateSlug={stateSlug}
        currentCitySlug={citySlug}
        onNavigate={handleNavigate}
        onOpenSitemap={() => setShowXmlSitemap(true)}
        onOpenGraph={() => setShowGraphVisualizer(true)}
        onOpenAudit={() => setShowAuditModal(true)}
        onOpenDistanceCalc={() => setShowDistanceCalc(true)}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={breadcrumbs}
        currentCategorySlug={categorySlug}
        currentStateSlug={stateSlug}
        currentCitySlug={citySlug}
        onNavigate={handleNavigate}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Local Service Landing Page View */}
        <PageContent
          servicePage={servicePage}
          category={category}
          state={state}
          city={city}
        />

        {/* Section Divider */}
        <div className="pt-6 border-t border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <span>Interconnected Link Web Engine</span>
                <span className="text-xs font-mono font-normal bg-indigo-950 text-indigo-300 border border-indigo-800 px-2 py-0.5 rounded">
                  pSEO Spider Net
                </span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Distributing PageRank authority across geographic, categorical, and thematic axes to eliminate orphan pages.
              </p>
            </div>

            <div className="hidden sm:flex items-center gap-3 font-mono text-xs text-slate-400">
              <span>Crawl Depth: <strong className="text-indigo-400">3</strong></span>
              <span>•</span>
              <span>PageRank Score: <strong className="text-emerald-400">{linkMesh.pageRankScore}</strong></span>
            </div>
          </div>

          {/* Three-Card Mesh Grid */}
          <div className="space-y-6">
            {/* Card 1: Geographic Proximity Links */}
            <NearbyCitiesWidget
              currentCityName={city.name}
              categoryName={category.name}
              nearbyCities={linkMesh.nearbyCities}
              onNavigate={handleNavigate}
            />

            {/* Card 2: Related Category Matrix Links */}
            <RelatedSpecialtiesWidget
              currentCityName={city.name}
              currentStateSlug={stateSlug}
              currentCitySlug={citySlug}
              relatedSpecialties={linkMesh.relatedSpecialties}
              onNavigate={handleNavigate}
            />

            {/* Card 3: Upward & Sibling Parent Hub Links */}
            <ParentHubsWidget
              categoryName={category.name}
              stateName={state.name}
              categorySlug={categorySlug}
              stateSlug={stateSlug}
              parentHubs={linkMesh.parentHubs}
              onNavigate={handleNavigate}
            />
          </div>
        </div>

        {/* Inline Graph Visualizer Quick View */}
        {showGraphVisualizer && (
          <div className="pt-6 border-t border-slate-800">
            <LinkMeshGraphVisualizer
              categorySlug={categorySlug}
              stateSlug={stateSlug}
              citySlug={citySlug}
              onNavigate={handleNavigate}
              onClose={() => setShowGraphVisualizer(false)}
            />
          </div>
        )}
      </main>

      {/* Programmatic Footer Directory */}
      <FooterDirectory
        onNavigate={handleNavigate}
        onOpenSitemap={() => setShowXmlSitemap(true)}
        onOpenGraph={() => setShowGraphVisualizer(true)}
        onOpenAudit={() => setShowAuditModal(true)}
      />

      {/* Modals */}
      {showXmlSitemap && (
        <XmlSitemapModal onClose={() => setShowXmlSitemap(false)} />
      )}

      {showAuditModal && (
        <PseoAuditModal
          currentUrl={`/${categorySlug}/${stateSlug}/${citySlug}`}
          onClose={() => setShowAuditModal(false)}
        />
      )}

      {showDistanceCalc && (
        <CityDistanceCalculatorModal
          onClose={() => setShowDistanceCalc(false)}
          onNavigate={handleNavigate}
        />
      )}
    </div>
  );
}
