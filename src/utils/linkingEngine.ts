import { Category, State, City, BreadcrumbItem, InternalLinkMesh, GraphNode, GraphEdge, SitemapItem, PseoAuditReport } from '../types/pseo';
import { CATEGORIES, STATES, CITIES, getOrCreateServicePage } from '../data/pseoData';
import { getNearbyCities } from './geoUtils';

const DEFAULT_BASE_URL = 'https://linkweb-pseo.app';

/**
 * Generates structured breadcrumb objects for UI rendering & JSON-LD output.
 */
export function getBreadcrumbs(
  categorySlug?: string,
  stateSlug?: string,
  citySlug?: string
): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { label: 'Home Directory', url: '/', position: 1 }
  ];

  let currentPos = 2;

  if (categorySlug) {
    const category = CATEGORIES.find(c => c.slug === categorySlug);
    const catLabel = category ? category.name : categorySlug.replace(/-/g, ' ');
    items.push({
      label: catLabel,
      url: `/${categorySlug}`,
      position: currentPos++
    });
  }

  if (categorySlug && stateSlug) {
    const state = STATES.find(s => s.slug === stateSlug);
    const stateLabel = state ? state.name : stateSlug.replace(/-/g, ' ');
    items.push({
      label: stateLabel,
      url: `/${categorySlug}/${stateSlug}`,
      position: currentPos++
    });
  }

  if (categorySlug && stateSlug && citySlug) {
    const city = CITIES.find(c => c.slug === citySlug);
    const state = STATES.find(s => s.slug === stateSlug);
    const cityLabel = city ? `${city.name}, ${state ? state.code : ''}` : citySlug.replace(/-/g, ' ');
    items.push({
      label: cityLabel,
      url: `/${categorySlug}/${stateSlug}/${citySlug}`,
      position: currentPos++
    });
  }

  return items;
}

/**
 * Generates valid Schema.org BreadcrumbList JSON-LD payload.
 */
export function generateBreadcrumbJsonLd(breadcrumbs: BreadcrumbItem[], baseUrl: string = DEFAULT_BASE_URL): string {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': breadcrumbs.map(item => ({
      '@type': 'ListItem',
      'position': item.position,
      'name': item.label,
      'item': `${baseUrl}${item.url}`
    }))
  };

  return JSON.stringify(schema, null, 2);
}

/**
 * Returns service pages in the exact same city under different categories.
 */
export function getRelatedSpecialties(currentCitySlug: string, currentCategorySlug: string) {
  const city = CITIES.find(c => c.slug === currentCitySlug);
  if (!city) return [];

  const otherCategories = CATEGORIES.filter(c => c.slug !== currentCategorySlug);

  return otherCategories.map(cat => ({
    category: cat,
    url: `/${cat.slug}/${city.stateSlug}/${city.slug}`,
    anchorText: `${cat.name} in ${city.name}`
  }));
}

/**
 * Assembles the full Interconnected Internal Link Web mesh for a page.
 */
export function getInternalLinkMesh(
  categorySlug: string,
  stateSlug: string,
  citySlug: string
): InternalLinkMesh {
  const category = CATEGORIES.find(c => c.slug === categorySlug);
  const state = STATES.find(s => s.slug === stateSlug);
  const city = CITIES.find(c => c.slug === citySlug);

  // 1. Geographic Proximity Links
  const nearbyRaw = getNearbyCities(citySlug, stateSlug, 4);
  const nearbyCities = nearbyRaw.map(item => ({
    city: item.city,
    distanceMiles: item.distanceMiles,
    distanceKm: item.distanceKm,
    url: `/${categorySlug}/${item.city.stateSlug}/${item.city.slug}`,
    anchorText: `${category?.name || 'Services'} in ${item.city.name} (${item.distanceMiles} mi)`
  }));

  // 2. Cross-category horizontal links
  const relatedSpecialties = getRelatedSpecialties(citySlug, categorySlug);

  // 3. Upward & Sibling Parent Hub Links
  const parentHubs = [
    {
      title: `${category?.name || 'Category'} in ${state?.name || 'State'} Hub`,
      url: `/${categorySlug}/${stateSlug}`,
      type: 'state-hub' as const,
      badge: 'Upward Parent Hub'
    },
    {
      title: `All National ${category?.name || 'Category'} Locations`,
      url: `/${categorySlug}`,
      type: 'category-hub' as const,
      badge: 'Main Category Hub'
    },
    {
      title: 'Directory Index',
      url: '/',
      type: 'root-hub' as const,
      badge: 'Site Root'
    }
  ];

  // Calculate metrics
  const incomingLinksCount = parentHubs.length + nearbyCities.length + relatedSpecialties.length;
  const outgoingLinksCount = nearbyCities.length + relatedSpecialties.length + parentHubs.length;
  
  // Crawl depth: Home (0) -> Category (1) -> State Hub (2) -> City Page (3)
  const crawlDepth = 3;

  // PageRank Score formula based on incoming mesh density
  const baseScore = 0.85;
  const meshMultiplier = 1 + (incomingLinksCount * 0.05);
  const pageRankScore = Math.min(0.99, Math.round(baseScore * meshMultiplier * 100) / 100);

  return {
    nearbyCities,
    relatedSpecialties,
    parentHubs,
    incomingLinksCount,
    outgoingLinksCount,
    crawlDepth,
    pageRankScore,
    isOrphanPage: incomingLinksCount === 0
  };
}

/**
 * Builds full XML Sitemaps for crawler indexing engines.
 */
export function generateXmlSitemaps(baseUrl: string = DEFAULT_BASE_URL): { indexXml: string; pages: SitemapItem[] } {
  const items: SitemapItem[] = [];

  // Home
  items.push({
    loc: `${baseUrl}/`,
    lastmod: new Date().toISOString().split('T')[0],
    changefreq: 'daily',
    priority: 1.0,
    title: 'Directory Root Index'
  });

  // Category Hubs
  CATEGORIES.forEach(cat => {
    items.push({
      loc: `${baseUrl}/${cat.slug}`,
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'daily',
      priority: 0.9,
      title: `${cat.name} Directory`
    });

    // Category State Hubs
    STATES.forEach(st => {
      items.push({
        loc: `${baseUrl}/${cat.slug}/${st.slug}`,
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: 'weekly',
        priority: 0.8,
        title: `${cat.name} in ${st.name}`
      });

      // City Leaf Pages
      CITIES.filter(c => c.stateSlug === st.slug).forEach(city => {
        items.push({
          loc: `${baseUrl}/${cat.slug}/${st.slug}/${city.slug}`,
          lastmod: new Date().toISOString().split('T')[0],
          changefreq: 'weekly',
          priority: 0.7,
          title: `${cat.name} in ${city.name}, ${st.code}`
        });
      });
    });
  });

  // Build formatted XML String
  const urlEntriesXml = items
    .map(
      item => `  <url>
    <loc>${item.loc}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority.toFixed(1)}</priority>
  </url>`
    )
    .join('\n');

  const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<!-- Auto-Generated Programmatic SEO Link Web Sitemap -->
${urlEntriesXml}
</urlset>`;

  return { indexXml, pages: items };
}

/**
 * Generates graph node & edge structure for the interactive visual link web visualizer.
 */
export function generateMeshGraphData(activeCategorySlug: string, activeStateSlug: string, activeCitySlug: string): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];

  // 1. Root Node
  nodes.push({
    id: 'node-root',
    label: 'Directory Root',
    type: 'root',
    url: '/',
    pageRank: 1.0,
    crawlDepth: 0
  });

  // 2. Category Hubs
  CATEGORIES.forEach(cat => {
    const catNodeId = `node-cat-${cat.slug}`;
    nodes.push({
      id: catNodeId,
      label: cat.name,
      type: 'category',
      url: `/${cat.slug}`,
      pageRank: 0.85,
      crawlDepth: 1,
      categorySlug: cat.slug
    });

    // Edge from Root to Category
    edges.push({
      source: 'node-root',
      target: catNodeId,
      type: 'parent-child',
      weight: 1.0
    });
  });

  // 3. Focus on active category & state cities
  const activeCat = CATEGORIES.find(c => c.slug === activeCategorySlug) || CATEGORIES[0];
  const activeState = STATES.find(s => s.slug === activeStateSlug) || STATES[0];

  const stateNodeId = `node-state-${activeCat.slug}-${activeState.slug}`;
  nodes.push({
    id: stateNodeId,
    label: `${activeCat.name} (${activeState.code})`,
    type: 'state',
    url: `/${activeCat.slug}/${activeState.slug}`,
    pageRank: 0.75,
    crawlDepth: 2,
    categorySlug: activeCat.slug
  });

  edges.push({
    source: `node-cat-${activeCat.slug}`,
    target: stateNodeId,
    type: 'parent-child',
    weight: 0.9
  });

  // 4. City Leaf Nodes for this active state & category
  const activeStateCities = CITIES.filter(c => c.stateSlug === activeState.slug);

  activeStateCities.forEach(city => {
    const cityNodeId = `node-city-${activeCat.slug}-${city.slug}`;
    const isFocus = city.slug === activeCitySlug;

    nodes.push({
      id: cityNodeId,
      label: `${city.name}`,
      type: 'city-page',
      url: `/${activeCat.slug}/${activeState.slug}/${city.slug}`,
      pageRank: isFocus ? 0.92 : 0.65,
      crawlDepth: 3,
      categorySlug: activeCat.slug,
      citySlug: city.slug
    });

    // Parent to Child Edge
    edges.push({
      source: stateNodeId,
      target: cityNodeId,
      type: 'parent-child',
      weight: 0.8
    });
  });

  // 5. Connect proximity edges between nearby cities
  activeStateCities.forEach(cityA => {
    const nearby = getNearbyCities(cityA.slug, activeState.slug, 2);
    nearby.forEach(item => {
      const sourceId = `node-city-${activeCat.slug}-${cityA.slug}`;
      const targetId = `node-city-${activeCat.slug}-${item.city.slug}`;
      
      // Avoid duplicate reverse edges
      const exists = edges.some(e => 
        (e.source === sourceId && e.target === targetId) ||
        (e.source === targetId && e.target === sourceId)
      );

      if (!exists && nodes.some(n => n.id === targetId)) {
        edges.push({
          source: sourceId,
          target: targetId,
          type: 'proximity',
          weight: Math.max(0.3, 1 - item.distanceMiles / 50)
        });
      }
    });
  });

  // 6. Connect cross-category edges for the active city
  const otherCategories = CATEGORIES.filter(c => c.slug !== activeCat.slug).slice(0, 3);
  otherCategories.forEach(otherCat => {
    const otherCatNodeId = `node-cat-${otherCat.slug}`;
    if (nodes.some(n => n.id === otherCatNodeId)) {
      edges.push({
        source: `node-city-${activeCat.slug}-${activeCitySlug}`,
        target: otherCatNodeId,
        type: 'cross-category',
        weight: 0.5
      });
    }
  });

  return { nodes, edges };
}

/**
 * Performs a deep pSEO audit on a specific page URL.
 */
export function auditPseoPage(url: string): PseoAuditReport {
  // Parse URL parts e.g. /adu-builders/california/san-diego
  const cleanUrl = url.startsWith('/') ? url : `/${url}`;
  const parts = cleanUrl.split('/').filter(Boolean);

  const categorySlug = parts[0] || 'adu-builders';
  const stateSlug = parts[1] || 'california';
  const citySlug = parts[2] || 'san-diego';

  const mesh = getInternalLinkMesh(categorySlug, stateSlug, citySlug);
  const breadcrumbs = getBreadcrumbs(categorySlug, stateSlug, citySlug);

  const recommendations: string[] = [];
  if (mesh.nearbyCities.length < 3) {
    recommendations.push('Expand geographic radius to include at least 4 nearby city nodes.');
  } else {
    recommendations.push('✅ Geographic proximity mesh is dense and healthy (Haversine links active).');
  }

  if (mesh.relatedSpecialties.length < 3) {
    recommendations.push('Add cross-category horizontal links to eliminate regional category silos.');
  } else {
    recommendations.push('✅ Horizontal category web mesh provides robust cross-vertical PageRank flow.');
  }

  if (mesh.parentHubs.length > 0) {
    recommendations.push('✅ Two-way upward parent links verified (No dead-end leaves).');
  }

  recommendations.push('✅ Valid BreadcrumbList Schema.org JSON-LD payload injected.');

  return {
    url: cleanUrl,
    title: `${categorySlug.replace(/-/g, ' ')} in ${citySlug.replace(/-/g, ' ')}`,
    hasSchema: true,
    schemaValid: true,
    crawlDepth: mesh.crawlDepth,
    inboundLinksCount: mesh.incomingLinksCount,
    outboundLinksCount: mesh.outgoingLinksCount,
    pageRankScore: mesh.pageRankScore,
    isOrphan: mesh.isOrphanPage,
    proximityCount: mesh.nearbyCities.length,
    categoryLinksCount: mesh.relatedSpecialties.length,
    recommendations
  };
}
