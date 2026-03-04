import { ChevronLeft, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = products.find((p) => p.id === resolvedParams.id);

  if (!product) {
    notFound();
  }
  
  return (
    <main className="bg-white min-h-screen pt-[140px] pb-24">
      <div className="max-w-[1300px] mx-auto px-6">
        
        {/* Back Navigation */}
        <Link href="/products" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-[#E31E24] transition-colors mb-10">
          <ChevronLeft size={14} strokeWidth={3} />
          BACK TO ALL PRODUCTS
        </Link>

        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Left: Product Image */}
          <div className="bg-[#F5F5F7] rounded-sm p-12 flex items-center justify-center border border-gray-100 aspect-square relative">
             <span className="absolute top-6 left-6 bg-white px-4 py-2 text-[10px] font-black tracking-widest uppercase text-[#0D243F] shadow-sm">
                {product.category}
             </span>
             <img 
               src={product.image} 
               alt={product.name} 
               className="w-full h-full object-contain mix-blend-darken"
             />
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col">
            <h1 className="text-4xl md:text-5xl font-black italic text-[#0D243F] mb-6">
              {product.name}
            </h1>
            
            <p className="text-gray-600 text-lg leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Key Specifications */}
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#E31E24] mb-4">
              TECHNICAL SPECIFICATIONS
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-[#F5F5F7] p-6 border border-gray-100">
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Viscosity Grade</span>
                <span className="block text-xl font-black text-[#0D243F]">{product.viscosity}</span>
              </div>
              <div className="bg-[#F5F5F7] p-6 border border-gray-100">
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Approvals</span>
                <span className="block text-lg font-black text-[#0D243F]">{product.specification}</span>
              </div>
            </div>

            {/* Performance Benefits */}
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#E31E24] mb-4">
              PERFORMANCE BENEFITS
            </h3>
            <ul className="flex flex-col gap-3 mb-10">
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <CheckCircle2 size={18} className="text-[#2B99D6] shrink-0" />
                Maximizes engine life under extreme temperatures and heavy loads.
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <CheckCircle2 size={18} className="text-[#2B99D6] shrink-0" />
                Extended drain intervals resulting in reduced Total Cost of Ownership (TCO).
              </li>
              <li className="flex items-start gap-3 text-gray-600 text-sm">
                <CheckCircle2 size={18} className="text-[#2B99D6] shrink-0" />
                Exceptional shear stability maintaining viscosity over time.
              </li>
            </ul>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-auto border-t border-gray-100 pt-8">
              <button className="flex-1 bg-[#E31E24] text-white px-8 py-4 font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-3 hover:bg-[#0D243F] transition-colors duration-300">
                REQUEST BULK QUOTE
              </button>
              <button className="flex-1 border-2 border-gray-200 text-gray-600 px-8 py-4 font-black uppercase text-[10px] tracking-widest flex items-center justify-center gap-3 hover:border-[#0D243F] hover:text-[#0D243F] transition-colors duration-300">
                <FileText size={16} /> DOWNLOAD TDS
              </button>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}