// import { Link } from "lucide-react";
import TripCard from "./TripCard";
import TripTracker from "./TripTracker";

import Link from "next/link";

export default function BentoGrid() {
  return (
    <section className="grid bg-[#ffe6c8]  text-black grid-cols-1 lg:grid-cols-3 gap-4  p-4">
      {/* Left Section */}
      <div className="lg:col-span-2  h-full  flex flex-col gap-4">
        <div className="bg-[#F6FFF6] flex flex-col justify-between  border border-gray-200 rounded-[24px] p-5  shadow-sm">
          <h1 className="text-[56px] tracking-tighter font-bold mb-2 leading-16">Lets plan your trip <br /> with AI</h1>
          
           <Link href="/Tripdetails/Inputdetails">
          <button className="bg-[#4DFF76] w-[450px]   mt-4 text-black px-6 py-3 rounded-2xl font-medium hover:opacity-90">
            Start now
          </button>
         
            
          </Link>

        </div>

        <div className="bg-[#F6FFF6] rounded-3xl p-6 shadow-sm">
          <div className="flex justify-between mb-4">
            <h2 className="text-3xl font-semibold tracking-tight">Trending AI Trips</h2>
            <button className="bg-gray-100 p-2 rounded-full text-gray-700">
              ↗
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-6">
      {trips.map((trip, index) => (
        <TripCard key={index} {...trip} />
      ))}
    </div>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <TripTracker />
    </section>
  );
}




const trips = [
  {
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    title: "Auli Ski Resort",
    category: "Adventure",
    description: "Experience the snowy slopes and panoramic Himalayan views.",
  },
  {
    image: "https://imgs.search.brave.com/tHjr-NvAv1EUJsamcYlImXw4YsMWjliJAfEmtcZnAQ4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE5/NDgzNDU2NS9waG90/by9ib2F0cy1vbi10/aGUtZ2FuZ2VzLXJp/dmVyLWluLXJpc2hp/a2VzaC5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9aXZqaTJH/OHVZSHNzM3FUaktG/UC04T2UwSWZnSlFm/YUdIQmE5cUJ1b3pR/ST0",
    title: "Rishikesh Rafting",
    category: "Adventure",
    description: "Thrilling river rafting and serene yoga retreats by the Ganga.",
  },
  {
    image: "https://imgs.search.brave.com/uFL0J7g7RzB80YbNsfIvj5Vt-anVmVDqaYagJP3hmGs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjE2/NTcyOTU5MC9waG90/by9wb3J0cmFpdC1v/Zi1uYWluaXRhbC1s/YWtlLWluZGlhLWFl/cmlhbC12aWV3LW9m/LW5haW5pdGFsLWxh/a2Utc3RvY2stcGhv/dG8uanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPXpSRVU5Tllq/R3dsbVVHY1p3ZlUz/TFJYcXlfOTJjb1Ni/ZGREWlhJSjdGYzQ9",
    title: "Nainital Lake",
    category: "Nature",
    description: "Relax by the calm lakeside surrounded by pine-covered hills.",
  },
];

