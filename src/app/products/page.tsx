"use client";

import { useState, useMemo } from 'react';
import { Search, ChevronRight, FileText, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import { products } from '@/data/products';

const categories = ["ALL PRODUCTS", "PASSENGER CARS", "HEAVY-DUTY", "AGRICULTURE", "INDUSTRIAL"];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("ALL PRODUCTS");
  const [searchQuery, setSearchQuery] = useState("");

  // Instantly filter products based on category clicks and search input
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === "ALL PRODUCTS" || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.viscosity.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <main className="bg-[#F5F5F7] min-h-screen pt-[105px]">
      
      {/* 1. Cinematic Hero Section */}
      <section className="bg-[#002e5b] py-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2000" 
            alt="NEWLUBE Product Line" 
            className="w-full h-full object-cover opacity-10 mix-blend-screen grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#002e5b] via-[#002e5b]/90 to-transparent"></div>
        </div>
        
        <div className="max-w-[1300px] mx-auto relative z-10 text-center flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase text-white mb-6">
            HIGH-PERFORMANCE <span className="text-[#E31E24]">LUBRICANTS</span>
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed font-medium text-blue-100/80 mb-10">
            Explore our comprehensive range of technically advanced engine oils, transmission fluids, and industrial greases engineered to protect your critical assets.
          </p>
        </div>
      </section>

      {/* 2. Interactive Search & Filter Bar */}
      <section className="bg-white border-b border-gray-200 sticky top-[105px] z-20 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex flex-col lg:flex-row justify-between items-center gap-6">
          
          {/* Left: Filter Buttons */}
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <button className="w-12 h-12 rounded-full bg-[#F5F5F7] border border-gray-100 flex items-center justify-center text-gray-500 hover:text-[#E31E24] hover:border-[#E31E24] transition-colors shrink-0">
              <SlidersHorizontal size={20} />
            </button>
          </div>

          {/* Center: Dynamic Category Tabs */}
          <div className="flex gap-8 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-hide flex-1 justify-center">
            {categories.map((category) => (
              <button 
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-[11px] font-black uppercase tracking-widest whitespace-nowrap pb-1 border-b-2 transition-colors ${
                  activeCategory === category 
                    ? 'text-[#E31E24] border-[#E31E24]' 
                    : 'text-gray-400 border-transparent hover:text-[#0D243F]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Right: Search Bar */}
          <div className="w-full lg:w-80">
            <div className="relative">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH BY VISCOSITY OR NAME..." 
                className="w-full bg-[#F5F5F7] border border-gray-100 rounded-full py-3 px-5 pl-12 text-[9px] font-black uppercase tracking-widest focus:outline-none focus:border-[#2B99D6] transition-colors text-gray-700"
              />
              <Search size={16} className="absolute left-5 top-3 text-gray-400" />
            </div>
          </div>

        </div>
      </section>

      {/* 3. Product Grid */}
      <section className="py-20 px-6">
        <div className="max-w-[1300px] mx-auto">
          
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <h3 className="text-2xl font-bold text-[#0D243F] mb-4">NO PRODUCTS FOUND</h3>
              <p className="text-gray-500">Try adjusting your search or category filter.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product.id} className="bg-white border border-gray-100 flex flex-col group hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-[#E31E24] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 z-10"></div>

                  <div className="w-full aspect-[4/3] bg-gray-50 flex items-center justify-center p-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-100/50 mix-blend-multiply pointer-events-none"></div>
                    <img src={product.image} alt={product.name} className="h-full w-auto object-contain mix-blend-darken group-hover:scale-110 transition-transform duration-700" />
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[8px] font-black tracking-widest uppercase text-[#0D243F] border border-gray-200 shadow-sm">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-8 flex flex-col flex-1">
                    <h3 className="font-black italic text-2xl text-[#0D243F] mb-4 group-hover:text-[#2B99D6] transition-colors">
                      {product.name}
                    </h3>
                    
                    <div className="bg-[#F5F5F7] rounded-sm p-4 mb-6 grid grid-cols-2 gap-4 border border-gray-100">
                      <div>
                        <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-widest mb-1">Viscosity</span>
                        <span className="block text-xs font-black text-[#0D243F]">{product.viscosity}</span>
                      </div>
                      <div>
                        <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-widest mb-1">Specification</span>
                        <span className="block text-xs font-black text-[#0D243F] truncate" title={product.specification}>{product.specification}</span>
                      </div>
                    </div>

                    <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3">
                      {product.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-100">
                      <button className="flex items-center gap-2 text-gray-400 hover:text-[#E31E24] transition-colors text-[9px] font-black uppercase tracking-widest">
                        <FileText size={14} /> TDS / SDS
                      </button>
                      
                      <Link href={`/products/${product.id}`} className="flex items-center gap-2 text-[#2B99D6] text-[10px] font-black uppercase tracking-widest group/btn">
                        VIEW DETAILS
                        <span className="w-5 h-5 rounded-full bg-[#2B99D6]/10 text-[#2B99D6] flex items-center justify-center group-hover/btn:bg-[#2B99D6] group-hover/btn:text-white transition-colors">
                          <ChevronRight size={12} strokeWidth={3} />
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </section>

      {/* 4. B2B Call to Action */}
      <section className="bg-[#0b131e] py-20 px-6 border-t-4 border-[#E31E24]">
        <div className="max-w-[1300px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-[#E31E24] shrink-0 border border-white/10 hidden md:flex">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-white mb-2">
                NEED A CUSTOM OEM FORMULATION?
              </h3>
              <p className="text-blue-100/70 text-sm font-medium max-w-xl">
                Our Ajman laboratory can engineer bulk lubrication solutions tailored to your specific fleet requirements and climate conditions.
              </p>
            </div>
          </div>
          <Link href="/contact" className="bg-[#2B99D6] text-white px-10 py-4 font-black uppercase text-[10px] tracking-widest flex items-center gap-3 hover:bg-white hover:text-[#0D243F] transition-colors duration-300 shrink-0">
            CONTACT EXPORT TEAM <ChevronRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}