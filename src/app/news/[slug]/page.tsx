import { ChevronLeft, Share2, Facebook, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { newsArticles } from '@/data/news';

// 1. Added 'async' and 'Promise' to safely handle modern Next.js routing
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  
  // 2. We 'await' the params to get the slug from the URL
  const resolvedParams = await params;
  const currentSlug = resolvedParams.slug;

  // 3. Find the matching article
  const article = newsArticles.find((p) => p.slug === currentSlug);

  // If no article matches the URL, show the 404 Not Found page
  if (!article) {
    notFound();
  }
  
  return (
    <main className="bg-white min-h-screen pt-[140px] pb-24">
      {/* 1. Article Header & Navigation */}
      <div className="max-w-[1000px] mx-auto px-6 mb-12">
        <Link 
          href="/news" 
          className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-[#E31E24] transition-colors mb-10"
        >
          <ChevronLeft size={14} strokeWidth={3} />
          BACK TO ALL NEWS
        </Link>

        <div className="flex items-center gap-4 mb-6">
          <span className="text-[10px] font-black tracking-widest uppercase text-[#E31E24]">
            {article.category}
          </span>
          <span className="text-gray-300">|</span>
          <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400">
            {article.date}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black italic text-[#0D243F] mb-8 leading-tight">
          {article.title}
        </h1>
        
        <div className="flex items-center justify-between border-t border-b border-gray-100 py-4">
          <span className="text-[10px] font-black tracking-widest uppercase text-gray-500">
            BY {article.author}
          </span>
          
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black tracking-widest uppercase text-gray-400 hidden md:block">
              SHARE ARTICLE
            </span>
            <button className="text-gray-400 hover:text-[#2B99D6] transition-colors"><Linkedin size={16} /></button>
            <button className="text-gray-400 hover:text-[#2B99D6] transition-colors"><Facebook size={16} /></button>
            <button className="text-gray-400 hover:text-[#2B99D6] transition-colors"><Twitter size={16} /></button>
            <button className="text-gray-400 hover:text-[#E31E24] transition-colors"><Share2 size={16} /></button>
          </div>
        </div>
      </div>

      {/* 2. Hero Image */}
      <div className="max-w-[1200px] mx-auto px-6 mb-16">
        <div className="w-full aspect-[21/9] md:aspect-[2.5/1] overflow-hidden bg-gray-100">
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* 3. Article Content */}
      <div className="max-w-[800px] mx-auto px-6">
        <article 
          className="prose prose-lg max-w-none text-gray-600 prose-headings:font-black prose-headings:italic prose-headings:text-[#0D243F] prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-6 prose-p:leading-relaxed prose-p:mb-6 prose-blockquote:border-l-4 prose-blockquote:border-[#E31E24] prose-blockquote:pl-6 prose-blockquote:py-2 prose-blockquote:my-10 prose-blockquote:italic prose-blockquote:font-bold prose-blockquote:text-xl prose-blockquote:text-[#0D243F] prose-blockquote:bg-gray-50 prose-li:mb-2"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </div>

    </main>
  );
}