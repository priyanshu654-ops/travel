"use client";
import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation"; // ✅ Import router

export default function TripTracker() {
  const [date, setDate] = useState<string>("");
  const [clock, setClock] = useState<string>("");
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const router = useRouter(); // ✅ Initialize router

  // 🕒 Update digital clock
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString("en-IN", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
      setDate(
        now.toLocaleDateString("en-IN", {
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // 🚀 Handle progress animation
  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;

    if (isRunning) {
      if (!startTimeRef.current) startTimeRef.current = Date.now();

      timer = setInterval(() => {
        const elapsed = Date.now() - (startTimeRef.current ?? Date.now());
        const percentage = Math.min((elapsed / 300000) * 100, 100); // 5 mins = 100%
        setProgress(percentage);

        if (percentage >= 100) {
          setIsRunning(false);
          clearInterval(timer);
        }
      }, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRunning]);

  // 🎛 Start/Stop handler + redirect
  const handleToggle = () => {
    if (isRunning) {
      setIsRunning(false);
    } else {
      if (progress >= 100) {
        setProgress(0);
      }
      startTimeRef.current = Date.now();
      setIsRunning(true);

      // ✅ Redirect immediately when starting the trip
      router.push("/Tripdetails/Inputmood");
    }
  };

  return (
    <div className="bg-gradient-to-b from-emerald-50 to-emerald-100 text-gray-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between border border-emerald-200 h-full">
      {/* Header */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-emerald-700">
            Trip Tracker
          </h2>
          <button className="bg-emerald-200 hover:bg-emerald-300 transition p-2 rounded-full text-emerald-800 text-lg shadow-sm">
            ↗
          </button>
        </div>

        {/* Digital Clock */}
        <div className="text-center mb-6">
          <div className="text-4xl sm:text-5xl font-mono font-bold text-gray-900 tracking-wider bg-gray-900/5 py-3 px-6 rounded-xl shadow-inner inline-block">
            {clock}
          </div>
          <p className="text-sm text-gray-600 mt-2">📅 {date}</p>
        </div>

        {/* Trip Image */}
        <div className="flex justify-center mb-6">
          <img
            src="https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=600&q=80"
            alt="Trip Progress"
            className="rounded-xl w-48 h-40 object-cover shadow-md"
          />
        </div>

        {/* Progress Bar */}
        <div className="mb-2 flex justify-between text-xs text-gray-600 font-semibold">
          <span>Trip Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-emerald-400 h-2.5 rounded-full transition-all duration-700 ease-in-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={handleToggle}
        className={`mt-8 py-3 rounded-xl font-semibold text-white transition-all shadow-md ${
          isRunning
            ? "bg-red-500 hover:bg-red-600"
            : "bg-emerald-500 hover:bg-emerald-600"
        }`}
      >
        {isRunning ? "Stop Trip" : "Start Trip"}
      </button>
    </div>
  );
}
