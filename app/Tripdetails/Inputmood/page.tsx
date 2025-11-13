'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

const moods = [
  { id: 'devotional', title: 'Pilgrimage / Devotional', color: 'from-yellow-400 to-yellow-600' },
  { id: 'family', title: 'Family Friendly', color: 'from-green-400 to-green-600' },
  { id: 'eco', title: 'Eco Parks & Environment', color: 'from-blue-400 to-blue-600' },
  { id: 'adventure', title: 'Adventure Sports', color: 'from-red-400 to-red-600' },
];

export default function MoodSelectionPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedMood, setSelectedMood] = useState('');

  const handleNext = () => {
    const tripData: any = {};
    searchParams.forEach((value, key) => (tripData[key] = value));
    tripData.mood = selectedMood;

    const query = new URLSearchParams(tripData).toString();
    router.push(`/explore?${query}`);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center p-6"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1496560736447-8bdb4b43f83e?auto=format&fit=crop&w=1920&q=80')",
      }}
    >
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-4xl border border-white/20">
        <h1 className="text-4xl font-bold text-center text-white mb-3 drop-shadow-md">
          🌍 Select Your Trip Mood
        </h1>
        <p className="text-center text-orange-100 mb-8">
          Choose what kind of journey you want to experience
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {moods.map((mood) => (
            <div
              key={mood.id}
              onClick={() => setSelectedMood(mood.id)}
              className={`cursor-pointer p-6 rounded-2xl text-white font-bold text-lg text-center shadow-lg transform transition-all duration-300 
              bg-gradient-to-br ${mood.color} 
              hover:scale-105 hover:shadow-2xl ${
                selectedMood === mood.id
                  ? 'ring-4 ring-offset-2 ring-orange-500 scale-105'
                  : ''
              }`}
            >
              {mood.title}
            </div>
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={!selectedMood}
          className={`mt-10 w-full py-3 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg 
            ${
              selectedMood
                ? 'bg-orange-500 hover:bg-orange-600 text-white'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
        >
          Next →
        </button>

        <p className="text-center text-orange-100 text-sm mt-4">
          Let’s explore Uttarakhand your way 🏔️
        </p>
      </div>
    </div>
  );
}
