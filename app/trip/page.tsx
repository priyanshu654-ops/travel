'use client';

import React, { useEffect, useState } from 'react';
import { Trash2, MapPin, Clock } from 'lucide-react';

export default function TripPage() {
  const [tripList, setTripList] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('tripList');
    if (saved) setTripList(JSON.parse(saved));
  }, []);

  const removePlace = (id: string) => {
    const updated = tripList.filter((p) => p.id !== id);
    setTripList(updated);
    localStorage.setItem('tripList', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-emerald-50 py-10 px-6">
      <h1 className="text-4xl font-extrabold text-center text-emerald-800 mb-10 tracking-tight">
        🗺️ Your Trip Roadmap
      </h1>

      {tripList.length === 0 ? (
        <p className="text-center text-gray-500 mt-20 text-lg">
          No places added yet — start planning your adventure!
        </p>
      ) : (
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-orange-400 to-emerald-400 rounded-full"></div>

          <div className="space-y-10">
            {tripList.map((place, index) => (
              <div key={place.id} className="relative flex items-start space-x-4">
                {/* Timeline marker */}
                <div className="z-10 flex items-center justify-center w-12 h-12 bg-white border-4 border-emerald-400 rounded-full shadow-md">
                  <MapPin className="text-emerald-600" size={20} />
                </div>

                {/* Card */}
                <div className="flex-1 bg-white rounded-2xl shadow-lg hover:shadow-xl transition p-4 sm:p-6 border border-gray-100 relative">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-bold text-gray-800">
                      {place.name}
                    </h2>
                    <button
                      onClick={() => removePlace(place.id)}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full sm:w-40 h-32 object-cover rounded-lg shadow-sm border border-gray-200"
                    />
                    <div className="text-gray-600 text-sm leading-relaxed">
                      <p className="mb-2 flex items-center gap-1 font-medium">
                        <MapPin size={14} className="text-emerald-500" />
                        {place.location || 'Unknown location'}
                      </p>
                      <p className="flex items-center gap-1">
                        <Clock size={14} className="text-orange-500" />
                        Estimated stop #{index + 1}
                      </p>
                    </div>
                  </div>

                  {/* Step connector */}
                  {index !== tripList.length - 1 && (
                    <div className="absolute left-[22px] -bottom-10 h-10 w-0.5 bg-emerald-300"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
