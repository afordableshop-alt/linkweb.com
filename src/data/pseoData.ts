import { Category, State, City, ServicePage } from '../types/pseo';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-adu',
    name: 'ADU Builders',
    slug: 'adu-builders',
    description: 'Turnkey Accessory Dwelling Unit design, permitting, and construction specialists.',
    icon: 'Home',
    popularKeywords: ['Granny Flats', 'Garage Conversions', 'Detached ADU', 'Attached ADU'],
    avgCostRange: '$120,000 - $280,000',
    typicalDuration: '4 - 8 Months'
  },
  {
    id: 'cat-permitting',
    name: 'Permitting Consultants',
    slug: 'permitting-consultants',
    description: 'Expert expedited building permits, zoning compliance, and municipal approvals.',
    icon: 'FileText',
    popularKeywords: ['Building Permits', 'Zoning Variance', 'Plan Check Approval', 'Environmental Review'],
    avgCostRange: '$2,500 - $8,500',
    typicalDuration: '3 - 6 Weeks'
  },
  {
    id: 'cat-roofing',
    name: 'Roofing Contractors',
    slug: 'roofing-contractors',
    description: 'Residential and commercial roof replacement, repair, and weatherproofing.',
    icon: 'Hammer',
    popularKeywords: ['Tile Roofing', 'Shingle Replacement', 'Flat Roof Waterproofing', 'Roof Inspection'],
    avgCostRange: '$8,000 - $24,000',
    typicalDuration: '2 - 5 Days'
  },
  {
    id: 'cat-solar',
    name: 'Solar Installers',
    slug: 'solar-installers',
    description: 'High-efficiency rooftop solar panel installations and clean battery storage systems.',
    icon: 'Sun',
    popularKeywords: ['Photovoltaic Systems', 'Tesla Powerwall', 'Net Metering', 'Off-Grid Solar'],
    avgCostRange: '$14,000 - $32,000',
    typicalDuration: '1 - 3 Days'
  },
  {
    id: 'cat-hvac',
    name: 'HVAC Specialists',
    slug: 'hvac-specialists',
    description: 'Energy-star heating, air conditioning installation, heat pumps, and duct maintenance.',
    icon: 'Wind',
    popularKeywords: ['Heat Pump Retrofit', 'Ductless Mini-Split', 'AC Replacement', 'Air Purification'],
    avgCostRange: '$4,500 - $16,000',
    typicalDuration: '1 - 2 Days'
  },
  {
    id: 'cat-electrical',
    name: 'Electrical Engineers',
    slug: 'electrical-engineers',
    description: 'Main panel upgrades, EV charger installation, residential rewiring, and smart home power.',
    icon: 'Zap',
    popularKeywords: ['200A Panel Upgrade', 'EV Charger Installation', 'Circuit Inspection', 'Backup Generators'],
    avgCostRange: '$1,800 - $7,500',
    typicalDuration: '1 - 3 Days'
  }
];

export const STATES: State[] = [
  {
    id: 'state-ca',
    name: 'California',
    code: 'CA',
    slug: 'california'
  },
  {
    id: 'state-tx',
    name: 'Texas',
    code: 'TX',
    slug: 'texas'
  },
  {
    id: 'state-fl',
    name: 'Florida',
    code: 'FL',
    slug: 'florida'
  }
];

export const CITIES: City[] = [
  // California Cities
  {
    id: 'city-sd',
    name: 'San Diego',
    stateSlug: 'california',
    slug: 'san-diego',
    lat: 32.7157,
    lng: -117.1611,
    population: 1386932,
    county: 'San Diego County',
    isMajorHub: true
  },
  {
    id: 'city-oceanside',
    name: 'Oceanside',
    stateSlug: 'california',
    slug: 'oceanside',
    lat: 33.1959,
    lng: -117.3795,
    population: 174000,
    county: 'San Diego County'
  },
  {
    id: 'city-chula-vista',
    name: 'Chula Vista',
    stateSlug: 'california',
    slug: 'chula-vista',
    lat: 32.6401,
    lng: -117.0842,
    population: 275000,
    county: 'San Diego County'
  },
  {
    id: 'city-escondido',
    name: 'Escondido',
    stateSlug: 'california',
    slug: 'escondido',
    lat: 33.1247,
    lng: -117.0808,
    population: 151000,
    county: 'San Diego County'
  },
  {
    id: 'city-carlsbad',
    name: 'Carlsbad',
    stateSlug: 'california',
    slug: 'carlsbad',
    lat: 33.1581,
    lng: -117.3506,
    population: 115000,
    county: 'San Diego County'
  },
  {
    id: 'city-el-cajon',
    name: 'El Cajon',
    stateSlug: 'california',
    slug: 'el-cajon',
    lat: 32.7948,
    lng: -116.9625,
    population: 106000,
    county: 'San Diego County'
  },
  {
    id: 'city-la',
    name: 'Los Angeles',
    stateSlug: 'california',
    slug: 'los-angeles',
    lat: 34.0522,
    lng: -118.2437,
    population: 3898747,
    county: 'Los Angeles County',
    isMajorHub: true
  },
  {
    id: 'city-long-beach',
    name: 'Long Beach',
    stateSlug: 'california',
    slug: 'long-beach',
    lat: 33.7701,
    lng: -118.1937,
    population: 466742,
    county: 'Los Angeles County'
  },
  {
    id: 'city-sf',
    name: 'San Francisco',
    stateSlug: 'california',
    slug: 'san-francisco',
    lat: 37.7749,
    lng: -122.4194,
    population: 873965,
    county: 'San Francisco County',
    isMajorHub: true
  },
  {
    id: 'city-sj',
    name: 'San Jose',
    stateSlug: 'california',
    slug: 'san-jose',
    lat: 37.3382,
    lng: -121.8863,
    population: 1013240,
    county: 'Santa Clara County'
  },
  {
    id: 'city-sacramento',
    name: 'Sacramento',
    stateSlug: 'california',
    slug: 'sacramento',
    lat: 38.5816,
    lng: -121.4944,
    population: 524943,
    county: 'Sacramento County'
  },

  // Texas Cities
  {
    id: 'city-austin',
    name: 'Austin',
    stateSlug: 'texas',
    slug: 'austin',
    lat: 30.2672,
    lng: -97.7431,
    population: 961855,
    county: 'Travis County',
    isMajorHub: true
  },
  {
    id: 'city-houston',
    name: 'Houston',
    stateSlug: 'texas',
    slug: 'houston',
    lat: 29.7604,
    lng: -95.3698,
    population: 2304580,
    county: 'Harris County',
    isMajorHub: true
  },
  {
    id: 'city-dallas',
    name: 'Dallas',
    stateSlug: 'texas',
    slug: 'dallas',
    lat: 32.7767,
    lng: -96.7970,
    population: 1304379,
    county: 'Dallas County',
    isMajorHub: true
  },

  // Florida Cities
  {
    id: 'city-miami',
    name: 'Miami',
    stateSlug: 'florida',
    slug: 'miami',
    lat: 25.7617,
    lng: -80.1918,
    population: 442241,
    county: 'Miami-Dade County',
    isMajorHub: true
  },
  {
    id: 'city-tampa',
    name: 'Tampa',
    stateSlug: 'florida',
    slug: 'tampa',
    lat: 27.9506,
    lng: -82.4572,
    population: 384959,
    county: 'Hillsborough County',
    isMajorHub: true
  }
];

// Helper to generate a realistic service page dynamically if not hardcoded
export function getOrCreateServicePage(categorySlug: string, stateSlug: string, citySlug: string): ServicePage {
  const category = CATEGORIES.find(c => c.slug === categorySlug) || CATEGORIES[0];
  const state = STATES.find(s => s.slug === stateSlug) || STATES[0];
  const city = CITIES.find(c => c.slug === citySlug) || CITIES[0];

  const title = `${category.name} in ${city.name}, ${state.code}`;
  
  return {
    id: `sp-${category.slug}-${city.slug}`,
    categorySlug: category.slug,
    stateSlug: state.slug,
    citySlug: city.slug,
    title,
    description: `Top-rated ${category.name.toLowerCase()} in ${city.name}, ${state.name}. Compare verified local reviews, municipal compliance guidelines, transparent cost breakdowns, and licensed contractors.`,
    rating: 4.9,
    reviewCount: 142 + Math.floor((city.population / 10000) % 200),
    content: {
      heroHeading: `Certified ${category.name} in ${city.name}, ${state.code}`,
      heroSubheading: `Streamlined local project execution tailored to ${city.county} building codes and municipal guidelines.`,
      overview: `Looking for reliable ${category.name.toLowerCase()} in ${city.name}? Our programmatic local network connects homeowner projects directly with fully vetted local professionals in ${city.name}, ${state.name}. Whether you are navigating setback regulations, municipal permit applications, or energy code mandates, our localized directory provides end-to-end clarity.`,
      localRegulations: `Building projects within ${city.name} must adhere to ${state.name} Building Standards Code alongside local ${city.county} municipal amendments. Clear zoning verification and pre-application plan checks prevent costly construction delays.`,
      averagePriceRange: category.avgCostRange,
      timeframe: category.typicalDuration,
      keyBenefits: [
        `100% Compliant with ${city.name} municipal zoning guidelines`,
        `Pre-screened licensed contractors with ${city.county} credentials`,
        `Upfront cost estimator with transparent local material breakdowns`,
        `Direct integration with local utility rebate programs in ${state.code}`
      ],
      contractors: [
        {
          name: `${city.name} Vanguard Construction`,
          rating: 4.9,
          reviewsCount: 88,
          address: `1024 Main St, ${city.name}, ${state.code}`,
          phone: `(619) 555-0142`,
          badge: 'Top Rated 2026'
        },
        {
          name: `Pacific Coast ${category.name.split(' ')[0]} Hub`,
          rating: 4.8,
          reviewsCount: 64,
          address: `450 Ocean View Blvd, ${city.name}, ${state.code}`,
          phone: `(619) 555-0199`,
          badge: 'Verified License'
        },
        {
          name: `MasterBuilt ${category.name} ${city.name}`,
          rating: 5.0,
          reviewsCount: 42,
          address: `780 Plaza Ave, ${city.name}, ${state.code}`,
          phone: `(619) 555-0271`,
          badge: 'Fast Turnaround'
        }
      ],
      faqs: [
        {
          question: `How much do ${category.name.toLowerCase()} cost in ${city.name}?`,
          answer: `On average, projects in ${city.name} range between ${category.avgCostRange}, depending on exact lot slope, utility access, square footage, and material grade.`
        },
        {
          question: `Do I need a building permit in ${city.name} for ${category.name.toLowerCase()}?`,
          answer: `Yes, ${city.name} requires building and zoning permits for all structural, electrical, and plumbing works. Working with certified experts ensures smooth approval without plan rejections.`
        },
        {
          question: `How long does the project approval take in ${city.county}?`,
          answer: `Permit plan check reviews in ${city.county} usually take ${category.typicalDuration}. Construction timing varies based on custom scope and inspections.`
        }
      ]
    }
  };
}
