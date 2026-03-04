"use client";

import { useState } from 'react';
import { Search, ChevronRight, Car, Truck, Construction, Tractor } from 'lucide-react';

const vehicleTypes = [
  { id: 'passenger', label: 'Passenger Cars', icon: <Car size={20} /> },
  { id: 'truck', label: 'Heavy-Duty', icon: <Truck size={20} /> },
  { id: 'offroad', label: 'Construction', icon: <Construction size={20} /> },
  { id: 'agri', label: 'Agriculture', icon: <Tractor size={20} /> },
];

export default function LubricantFinder() {
  const [selectedType, setSelectedType] = useState('passenger');

  return (
    <section className="relative z-20 -mt-32 px-6">
      <div className="max-w-[1300px] mx-auto bg-white shadow-2xl overflow-hidden rounded-sm">
        
        {/* Header Bar */}
        <div className="bg-[#0b131e] px-8 py-6 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#E31E24] flex items-center justify-center text-white">
              <Search size={18} strokeWidth={3} />
            </div>
            <div>
              <h3 className="text-white font-black italic uppercase text-lg tracking-tighter">
                LUBRICANT FINDER
              </h3>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                Match the right fluid to your engine
              </p>
            </div>
          </div>
          <button className="hidden md:block text-[10px] font-black uppercase tracking-widest text-[#2B99D6] border-b border-[#2B99D6] pb-0.5 hover:text-white hover:border-white transition-colors">
            ADVANCED SEARCH
          </button>
        </div>

        {/* Selection Interface */}
        <div className="p-8 md:p-12 grid lg:grid-cols-4 gap-8">
          
          {/* Step 1: Vehicle Type */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">01. SELECT SECTOR</span>
            <div className="grid grid-cols-2 gap-2">
              {vehicleTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`flex flex-col items-center justify-center p-4 border transition-all duration-300 gap-2 ${
                    selectedType === type.id 
                    ? 'border-[#E31E24] bg-[#E31E24]/5 text-[#E31E24]' 
                    : 'border-gray-100 bg-gray-50 text-gray-400 hover:border-gray-300'
                  }`}
                >
                  {type.icon}
                  <span className="text-[9px] font-black uppercase tracking-tighter">{type.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Make */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">02. SELECT MAKE</span>
            <select className="w-full bg-gray-50 border border-gray-100 p-4 text-xs font-bold uppercase tracking-widest text-gray-700 outline-none focus:border-[#2B99D6]">
              <option>Select Manufacturer...</option>
              <option>Toyota</option>
              <option>Mercedes-Benz</option>
              <option>Caterpillar</option>
              <option>Volvo</option>
            </select>
          </div>

          {/* Step 3: Model */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">03. SELECT MODEL</span>
            <select className="w-full bg-gray-50 border border-gray-100 p-4 text-xs font-bold uppercase tracking-widest text-gray-700 outline-none focus:border-[#2B99D6]">
              <option>Select Model...</option>
              <option>Land Cruiser</option>
              <option>Actros</option>
              <option>320D Excavator</option>
            </select>
          </div>

          {/* Final Action */}
          <div className="flex flex-col justify-end">
            <button className="bg-[#E31E24] text-white w-full py-5 font-black uppercase text-[11px] tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-[#0b131e] transition-colors shadow-lg">
              FIND PRODUCTS <ChevronRight size={16} strokeWidth={3} />
            </button>
          </div>

        </div>

        {/* Dynamic Footer Info */}
        <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 flex items-center justify-center gap-8">
          <div className="flex items-center gap-2 opacity-50">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[8px] font-bold uppercase tracking-widest text-gray-500">Live Database Sync</span>
          </div>
          <div className="text-[8px] font-bold uppercase tracking-widest text-gray-400">
            Updated: 2026 Engine Specifications
          </div>
        </div>

      </div>
    </section>
  );
}