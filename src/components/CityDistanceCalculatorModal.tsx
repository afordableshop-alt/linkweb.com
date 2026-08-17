import React, { useState } from 'react';
import { Compass, MapPin, Navigation, ArrowRight, ShieldCheck } from 'lucide-react';
import { CITIES } from '../data/pseoData';
import { calculateHaversineDistance } from '../utils/geoUtils';

interface CityDistanceCalculatorModalProps {
  onClose: () => void;
  onNavigate: (categorySlug: string, stateSlug: string, citySlug: string) => void;
}

export const CityDistanceCalculatorModal: React.FC<CityDistanceCalculatorModalProps> = ({
  onClose,
  onNavigate
}) => {
  const [city1Slug, setCity1Slug] = useState('san-diego');
  const [city2Slug, setCity2Slug] = useState('oceanside');

  const city1 = CITIES.find(c => c.slug === city1Slug) || CITIES[0];
  const city2 = CITIES.find(c => c.slug === city2Slug) || CITIES[1];

  const distanceMiles = Math.round(
    calculateHaversineDistance(city1.lat, city1.lng, city2.lat, city2.lng, 'miles') * 10
  ) / 10;

  const distanceKm = Math.round(
    calculateHaversineDistance(city1.lat, city1.lng, city2.lat, city2.lng, 'km') * 10
  ) / 10;

  const isNearbyInMesh = distanceMiles <= 60;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-xl w-full p-6 shadow-2xl relative">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-950 border border-indigo-800 rounded-lg">
              <Compass className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-white">Spatial Proximity Haversine Calculator</h2>
              <p className="text-xs text-slate-400">Great-Circle Spatial Distance Engine for pSEO Mesh</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white font-bold text-lg px-2"
          >
            ✕
          </button>
        </div>

        {/* Selector Form */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Origin City A</label>
            <select
              value={city1Slug}
              onChange={e => setCity1Slug(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              {CITIES.map(c => (
                <option key={c.id} value={c.slug}>
                  {c.name}, {c.stateSlug.toUpperCase().slice(0, 2)}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500 font-mono mt-1">
              Lat: {city1.lat.toFixed(4)}, Lng: {city1.lng.toFixed(4)}
            </p>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1">Destination City B</label>
            <select
              value={city2Slug}
              onChange={e => setCity2Slug(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              {CITIES.map(c => (
                <option key={c.id} value={c.slug}>
                  {c.name}, {c.stateSlug.toUpperCase().slice(0, 2)}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500 font-mono mt-1">
              Lat: {city2.lat.toFixed(4)}, Lng: {city2.lng.toFixed(4)}
            </p>
          </div>
        </div>

        {/* Distance Display Box */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 text-center space-y-2 mb-6">
          <p className="text-xs uppercase font-mono tracking-wider text-slate-400">Calculated Haversine Distance</p>
          <div className="flex items-center justify-center gap-2 text-2xl sm:text-3xl font-extrabold text-white">
            <span className="text-indigo-400">{distanceMiles} Miles</span>
            <span className="text-slate-600">/</span>
            <span className="text-emerald-400">{distanceKm} Km</span>
          </div>

          <div className="pt-2">
            {isNearbyInMesh ? (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-3 py-1 rounded-full font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Linked in Nearby Cities Proximity Widget (&le; 60 miles)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-amber-400 bg-amber-950/80 border border-amber-800/80 px-3 py-1 rounded-full font-medium">
                Regional Hub Link (&gt; 60 miles)
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-800">
          <button
            onClick={() => {
              onNavigate('adu-builders', city1.stateSlug, city1.slug);
              onClose();
            }}
            className="text-indigo-400 hover:underline cursor-pointer flex items-center gap-1 font-medium"
          >
            Go to {city1.name} Page &rarr;
          </button>

          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium cursor-pointer"
          >
            Close Calculator
          </button>
        </div>
      </div>
    </div>
  );
};
