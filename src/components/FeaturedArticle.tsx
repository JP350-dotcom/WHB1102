import React from 'react';
import { Article } from '../types';
import { BookOpen, Calendar, User, Eye } from 'lucide-react';

interface FeaturedArticleProps {
  article: Article | null;
  onReadMore: (article: Article) => void;
}

export default function FeaturedArticle({ article, onReadMore }: FeaturedArticleProps) {
  if (!article) {
    return (
      <section id="wh-featured-fallback" className="p-10 bg-white border-r border-slate-200 h-full flex flex-col items-center justify-center text-center">
        <p className="font-serif italic text-slate-400 text-lg">No featured announcements at this time.</p>
      </section>
    );
  }

  // Extract first paragraph for summary
  const paragraphs = article.content.split('\n\n');
  const summaryParagraph = paragraphs[0] || '';
  const secondParagraph = paragraphs[1] || '';

  return (
    <section id="wh-featured-section" className="p-8 md:p-12 bg-white border-r border-slate-200 flex flex-col justify-between h-full overflow-y-auto">
      <div className="max-w-3xl space-y-6">
        
        {/* Banner category tag */}
        <div className="flex items-center gap-3">
          <span className="text-[#002d62] text-xs font-bold uppercase tracking-widest block border-l-4 border-[#002d62] pl-3">
            Featured Release
          </span>
          <span className="text-[10px] bg-[#c5a059]/10 text-[#002d62] font-semibold px-2.5 py-0.5 rounded-full border border-[#c5a059]/20 uppercase tracking-wider">
            {article.category}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#0a1f44] leading-tight font-serif tracking-tight">
          {article.title}
        </h2>

        {/* Date and Author Info line */}
        <div className="flex items-center gap-6 text-xs text-slate-500 font-sans font-medium border-y border-slate-100 py-3">
          <div className="flex items-center gap-1.5">
            <Calendar size={13} className="text-[#c5a059]" />
            <span>{article.date}</span>
            {article.time && <span className="opacity-60">• {article.time}</span>}
          </div>
          <div className="flex items-center gap-1.5">
            <User size={13} className="text-[#c5a059]" />
            <span>{article.author}</span>
          </div>
        </div>

        {/* Short Summary Preview text */}
        <div className="text-slate-700 text-base md:text-lg leading-relaxed font-serif space-y-4">
          <p className="font-medium text-[#0a1f44]">
            {summaryParagraph}
          </p>
          {secondParagraph && (
            <p className="opacity-85 text-sm md:text-base line-clamp-4">
              {secondParagraph}
            </p>
          )}
        </div>

        {/* Special Cursive Callout signature block */}
        {article.cursiveQuote && (
          <div className="p-6 bg-[#f0f4f8] border-l-8 border-[#c5a059] rounded-r-md shadow-sm relative overflow-hidden group hover:shadow-md transition-shadow">
            <div className="absolute top-1 right-2 text-6xl text-[#002d62]/5 font-serif pointer-events-none select-none">
              “
            </div>
            <p className="text-2xl md:text-3xl text-[#002d62] font-cursive leading-relaxed">
              {article.cursiveQuote}
            </p>
            {article.signatureName && (
              <div className="mt-3 flex justify-end items-center gap-2">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 font-sans">
                  Official Signature:
                </span>
                <span className="text-xl text-[#c5a059] font-cursive border-b border-[#c5a059]/30 px-2 pb-0.5 select-none font-medium">
                  {article.signatureName}
                </span>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Button to read the full briefing */}
      <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
        <div className="text-[11px] uppercase tracking-widest text-slate-400 font-bold flex items-center gap-1.5">
          <BookOpen size={12} className="text-[#c5a059]" />
          Executive Branch Release
        </div>
        
        <button
          id={`wh-read-featured-${article.id}`}
          onClick={() => onReadMore(article)}
          className="flex items-center gap-2 px-6 py-3 rounded text-xs font-bold text-white bg-[#002d62] hover:bg-[#001a3d] border border-transparent hover:border-[#c5a059] uppercase tracking-widest shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
        >
          <Eye size={14} />
          Read Full Document
        </button>
      </div>
    </section>
  );
}
