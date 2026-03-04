"use client";

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Globe, ChevronDown, Menu } from 'lucide-react';

const productCategories = [
  "Passenger Cars", "Trucks and Buses", "Construction and Mining",
  "Agriculture", "Gardening", "Motorcycle & ATV", "Industry", "Marine", "Other"
];

const whyLinks = [
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isWhyOpen, setIsWhyOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-[100] shadow-sm bg-white">
      {/* TOP UTILITY BAR: Dark Navy */}
      <div className="bg-[#0D243F] text-white py-1.5 px-6">
        <div className="max-w-[1440px] mx-auto flex justify-end items-center gap-5 text-[10px] font-black uppercase tracking-widest">
          <button className="bg-[#2B99D6] hover:bg-[#1f7db3] px-4 py-1.5 rounded-sm transition-colors">
            Find your lubricant
          </button>
          <div className="hidden sm:flex items-center gap-1.5 cursor-pointer border-l border-white/10 pl-5 ml-1">
            <Globe size={12} />
            <span>English</span>
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION: White */}
      <div className="relative py-3 px-6 border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          
          <div className="flex items-center gap-12">
            {/* BRAND LOGO */}
            <Link href="/" className="flex items-center">
              <Image src="/logo.png" alt="TEXLUBE" width={140} height={35} priority className="object-contain" />
            </Link>

            {/* DESKTOP LINKS */}
            <nav className="hidden lg:flex gap-8 text-[12px] font-black uppercase tracking-[0.15em] text-[#0D243F]">
              
              {/* PRODUCTS DROPDOWN */}
              <div className="relative py-4" onMouseEnter={() => setIsProductsOpen(true)} onMouseLeave={() => setIsProductsOpen(false)}>
                <button className="hover:text-[#2B99D6] flex items-center gap-1 transition-colors outline-none">
                  Products <ChevronDown size={14} className={`transition-transform ${isProductsOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`absolute top-full left-0 w-[280px] bg-white shadow-2xl border-t-2 border-[#E31E24] transition-all duration-300 ${isProductsOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                  <ul className="py-2">
                    {productCategories.map((cat) => (
                      <li key={cat} className="border-b border-gray-50 last:border-none">
                        <Link href={`/products/${cat.toLowerCase().replace(/ /g, '-')}`} className="block px-6 py-4 text-[11px] font-bold hover:bg-[#F5F5F7] hover:text-[#2B99D6] transition-colors">{cat}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* WHY TEXLUBE DROPDOWN */}
              <div className="relative py-4" onMouseEnter={() => setIsWhyOpen(true)} onMouseLeave={() => setIsWhyOpen(false)}>
                <button className="hover:text-[#2B99D6] flex items-center gap-1 transition-colors outline-none">
                  Why TEXLUBE <ChevronDown size={14} className={`transition-transform ${isWhyOpen ? 'rotate-180' : ''}`} />
                </button>
                <div className={`absolute top-full left-0 w-[240px] bg-white shadow-2xl border-t-2 border-[#E31E24] transition-all duration-300 ${isWhyOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                  <ul className="py-2">
                    {whyLinks.map((link) => (
                      <li key={link.name} className="border-b border-gray-50 last:border-none">
                        <Link href={link.href} className="block px-6 py-4 text-[11px] font-bold hover:bg-[#F5F5F7] hover:text-[#2B99D6] transition-colors">{link.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link href="/news" className="hover:text-[#2B99D6] py-4 transition-colors">News</Link>
            </nav>
          </div>
          
          <div className="flex items-center gap-6 text-[#0D243F]">
            <Search size={18} className="cursor-pointer hover:text-[#2B99D6] transition-colors" />
            <Menu size={22} className="lg:hidden cursor-pointer" />
          </div>
        </div>
      </div>
    </header>
  );
}