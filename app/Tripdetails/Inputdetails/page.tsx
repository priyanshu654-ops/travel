'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

export default function TripDetailsPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    travelDays: '',
    destination: '',
    startDate: '',
    startDuration: 'morning',
    startLocation: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    const query = new URLSearchParams(formData as any).toString();
    router.push(`/trip/mood?${query}`);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-6"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="w-full max-w-lg bg-white/15 backdrop-blur-md border border-white/30 rounded-3xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-white mb-2">
          🏞️ Plan Your Trip
        </h1>
        <p className="text-center text-orange-100 mb-6">
          Adventure awaits — tell us your travel details below!
        </p>

        <div className="space-y-5">
          <div>
            <label className="block font-semibold text-white mb-1">
              Travel Days
            </label>
            <input
              type="number"
              name="travelDays"
              value={formData.travelDays}
              onChange={handleChange}
              placeholder="Number of days"
              className="w-full border-none p-3 rounded-xl bg-white/80 text-gray-800 focus:ring-2 focus:ring-orange-500 outline-none shadow-sm"
            />
          </div>

          <div>
            <label className="block font-semibold text-white mb-1">
              Destination
            </label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="City or region"
              className="w-full border-none p-3 rounded-xl bg-white/80 text-gray-800 focus:ring-2 focus:ring-orange-500 outline-none shadow-sm"
            />
          </div>

          <div>
            <label className="block font-semibold text-white mb-1">
              Start Date
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full border-none p-3 rounded-xl bg-white/80 text-gray-800 focus:ring-2 focus:ring-orange-500 outline-none shadow-sm"
            />
          </div>

          <div>
            <label className="block font-semibold text-white mb-1">
              Start Duration
            </label>
            <select
              name="startDuration"
              value={formData.startDuration}
              onChange={handleChange}
              className="w-full border-none p-3 rounded-xl bg-white/80 text-gray-800 focus:ring-2 focus:ring-orange-500 outline-none shadow-sm"
            >
              <option value="morning">Morning</option>
              <option value="midday">Midday</option>
              <option value="night">Night</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-white mb-1">
              Start Location
            </label>
            <input
              type="text"
              name="startLocation"
              value={formData.startLocation}
              onChange={handleChange}
              placeholder="City or landmark"
              className="w-full border-none p-3 rounded-xl bg-white/80 text-gray-800 focus:ring-2 focus:ring-orange-500 outline-none shadow-sm"
            />
          </div>
        </div>

        <Link href="/Tripdetails/Inputmood">
          <button
            onClick={handleNext}
            className="mt-8 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Next →
          </button>
        </Link>

        <p className="text-center text-orange-100 text-sm mt-4">
          Begin your Uttarakhand journey with confidence 🌄
        </p>
      </div>
    </div>
  );
}
