import Image from 'next/image';
import LubricantFinder from "@/components/LubricantFinder";
import Solutions from "@/components/Solutions";
import BusinessGrowth from "@/components/BusinessGrowth";
import PartnerNetwork from "@/components/PartnerNetwork";
import LatestMedia from "@/components/LatestMedia";
import GlobalReach from "@/components/GlobalReach";
import NewsSection from "@/components/NewsSection";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <main className="bg-white">
     {/* HERO SECTION */}
      <section className="relative bg-[#002e5b] pt-[140px] pb-48 px-6 overflow-hidden text-white">
        
        {/* TWO-COLUMN GRID CONTAINER */}
        <div className="max-w-[1300px] mx-auto grid md:grid-cols-2 gap-16 items-center z-10 relative">
          
          {/* LEFT COLUMN: Text Description & Action Buttons */}
          <div>
            <h1 className="text-2xl md:text-3xl font-black uppercase tracking-tighter leading-[0.85] mb-8">
              THE WINNING FORMULA <br /> 
              <span className="text">FOR YOUR VEHICLE</span>
            </h1>

            <div className="flex items-start gap-4 mb-12 max-w-xl">
             {/* Red vertical accent bar - Removed 'h-full' and relying on 'items-stretch' */}
  {/* Description with bulletproof red vertical border */}
<div className="border-l-[6px] border-[#E31E24] pl-5 mb-12 max-w-xl">
  <h3 className="text-xl font-bold tracking-widest uppercase mb-3 text-blue-100">
    DESIGNED TO RAISE ENGINE PERFORMANCE.
  </h3>
  <p className="text-sm leading-relaxed font-medium text-blue-100/80 italic">
    Precision development vital to improving the life force of engines. We 
    engineer success through technical excellence.
  </p>
</div>

</div>

            <div className="flex gap-6 items-center justify-start">
              <button className="bg-[#E31E24] px-10 py-4 font-black uppercase text-[10px] tracking-widest hover:bg-white hover:text-[#0D243F] transition-all duration-300 shadow-lg">
                ENGINEER SUCCESS
              </button>
              <button className="text-[10px] font-black uppercase tracking-widest border-b border-white/30 hover:border-white transition-all py-1">
                OUR TECHNOLOGY
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Static Image Placeholder */}
          {/* Removed 'group' class from container */}
          <div className="relative aspect-[4/3] overflow-hidden shadow-2xl rounded-sm">
              {/* Inner shadow/gradient to blend the image border with the background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#002e5b]/40 via-transparent to-transparent z-10 pointer-events-none"></div>
              
              <Image 
                src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=2000" 
                alt="High-impact engine lubricant product shot Placeholder" 
                fill
                /* Removed hover scale and transition duration classes */
                className="object-cover object-center opacity-80 mix-blend-overlay"
                priority
              />
          </div>

        </div>
      </section>

      {/* REMAINDER OF PAGE */}
      <LubricantFinder />
      <Solutions />
      <BusinessGrowth />
      <PartnerNetwork />
      <LatestMedia />
      <GlobalReach />
      <NewsSection />
      <ContactSection />
    </main>
  );
}