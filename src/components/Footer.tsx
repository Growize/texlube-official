import Link from 'next/link';
import Image from 'next/image'; // Fixed the missing import
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, ChevronRight, FileCode } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b131e] text-white pt-24 pb-12 px-6 border-t border-white/5">
      <div className="max-w-[1300px] mx-auto">
        
        {/* Top Section: Brand Logo & Navigation */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Column 1: TEXLUBE Brand Logo */}
          <div className="flex flex-col gap-8">
            <Link href="/" className="inline-block group">
              <div className="relative w-[180px] h-[50px]">
                <Image 
                  src="/logo-placeholder.png" 
                  alt="TEXLUBE Logo" // Updated brand name
                  fill
                  className="object-contain object-left transition-opacity group-hover:opacity-80"
                  priority
                />
              </div>
            </Link>
            <p className="text-blue-100/60 text-xs leading-relaxed font-medium">
              A premier manufacturer of high-performance lubricants engineered in the UAE for the world's most demanding environments.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#E31E24] hover:text-white transition-all">
                <Linkedin size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#E31E24] hover:text-white transition-all">
                <Instagram size={14} />
              </a>
            </div>
          </div>

          {/* Column 2: Solutions & Technical Hub */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2B99D6] mb-8">SOLUTIONS</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/products" className="text-xs font-bold text-gray-400 hover:text-white flex items-center gap-2 group"><ChevronRight size={12} className="text-[#E31E24] opacity-0 group-hover:opacity-100 transition-opacity" /> Passenger Cars</Link></li>
              <li><Link href="/products" className="text-xs font-bold text-gray-400 hover:text-white flex items-center gap-2 group"><ChevronRight size={12} className="text-[#E31E24] opacity-0 group-hover:opacity-100 transition-opacity" /> Heavy-Duty</Link></li>
              <li><Link href="/products" className="text-xs font-bold text-gray-400 hover:text-white flex items-center gap-2 group"><ChevronRight size={12} className="text-[#E31E24] opacity-0 group-hover:opacity-100 transition-opacity" /> Industrial</Link></li>
              <li className="pt-2 border-t border-white/5 mt-2">
                <Link href="/technical-data" className="text-xs font-black text hover:text-white flex items-center gap-2 group">
                 
                  TECHNICAL DATA (TDS)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2B99D6] mb-8">COMPANY</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/about" className="text-xs font-bold text-gray-400 hover:text-white flex items-center gap-2 group"><ChevronRight size={12} className="text-[#E31E24] opacity-0 group-hover:opacity-100 transition-opacity" /> About Us</Link></li>
              <li><Link href="/news" className="text-xs font-bold text-gray-400 hover:text-white flex items-center gap-2 group"><ChevronRight size={12} className="text-[#E31E24] opacity-0 group-hover:opacity-100 transition-opacity" /> News & Insights</Link></li>
              <li><Link href="/careers" className="text-xs font-bold text-gray-400 hover:text-white flex items-center gap-2 group"><ChevronRight size={12} className="text-[#E31E24] opacity-0 group-hover:opacity-100 transition-opacity" /> Careers</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Hub */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2B99D6] mb-8">CONTACT HUB</h4>
            <ul className="flex flex-col gap-6">
              <li className="flex items-start gap-4">
                <MapPin size={16} className="text-[#E31E24] shrink-0" />
                <span className="text-xs text-gray-400 leading-relaxed font-medium">Ajman Industrial Area 2,<br />UAE</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={16} className="text-[#E31E24] shrink-0" />
                <span className="text-xs text-gray-400 font-medium">+971 6 123 4567</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={16} className="text-[#E31E24] shrink-0" />
                <span className="text-xs text-gray-400 font-medium">export@texlube.com</span> 
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            © {currentYear} TEXLUBE LUBRICANTS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="text-[10px] font-bold text-gray-500 hover:text-white uppercase tracking-widest transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-[10px] font-bold text-gray-500 hover:text-white uppercase tracking-widest transition-colors">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}