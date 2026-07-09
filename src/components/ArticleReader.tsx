import React, { useState } from 'react';
import { Article } from '../types';
import OfficialSeal from './OfficialSeal';
import { X, Copy, Check, Printer, Calendar, User, ArrowLeft, HeartHandshake, Maximize2, Minimize2 } from 'lucide-react';

interface ArticleReaderProps {
  article: Article;
  onClose: () => void;
}

export default function ArticleReader({ article, onClose }: ArticleReaderProps) {
  const [copied, setCopied] = useState(false);
  const [isImmersiveMode, setIsImmersiveMode] = useState(false);

  const handleCopyLink = () => {
    const mockUrl = `${window.location.origin}/briefing/${article.id}`;
    navigator.clipboard.writeText(mockUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className={isImmersiveMode ? "fixed inset-0 z-50 bg-[#001026]/90 backdrop-blur-md overflow-y-auto p-4 md:p-10 flex justify-center items-start select-text" : "h-full w-full"}
    >
      <div 
        id="wh-article-reader" 
        className={`bg-[#fcfbf9] paper-bg flex flex-col border relative transition-all duration-300 ${
          isImmersiveMode 
            ? 'w-full max-w-4xl rounded-xl shadow-2xl border-slate-300 min-h-full' 
            : 'h-full border-slate-200 shadow-xl'
        }`}
      >
        {/* Reader Control Header Bar */}
        <div className="bg-[#002d62] text-white p-3 px-6 flex justify-between items-center shrink-0 border-b-2 border-[#c5a059]">
          <button
            id="wh-reader-back-btn"
            onClick={isImmersiveMode ? () => setIsImmersiveMode(false) : onClose}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white hover:text-[#c5a059] transition-colors cursor-pointer"
          >
            <ArrowLeft size={14} />
            <span>{isImmersiveMode ? 'Exit Fullscreen' : 'Back to Feed'}</span>
          </button>

          <div className="flex gap-2">
            <button
              id="wh-reader-expand-btn"
              onClick={() => setIsImmersiveMode(!isImmersiveMode)}
              className="flex items-center gap-1 px-3 py-1 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded border border-white/5 hover:border-white/20 transition-all cursor-pointer"
              title={isImmersiveMode ? "Exit Fullscreen" : "Fullscreen Immersive Read"}
            >
              {isImmersiveMode ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
              <span>{isImmersiveMode ? 'Minimize' : 'Fullscreen'}</span>
            </button>

            <button
              id="wh-reader-copy-btn"
              onClick={handleCopyLink}
              className="flex items-center gap-1 px-3 py-1 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded border border-white/5 hover:border-white/20 transition-all cursor-pointer"
              title="Copy Statement Link"
            >
              {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
              <span>{copied ? 'Copied' : 'Copy Link'}</span>
            </button>
            
            <button
              id="wh-reader-print-btn"
              onClick={handlePrint}
              className="flex items-center gap-1 px-3 py-1 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded border border-white/5 hover:border-white/20 transition-all cursor-pointer"
              title="Print Official Document"
            >
              <Printer size={12} />
              <span>Print</span>
            </button>

            <button
              id="wh-reader-close-btn"
              onClick={onClose}
              className="p-1 text-white/70 hover:text-white hover:bg-white/10 rounded cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Official Government Memorandum Document Body */}
        <div className="flex-1 overflow-y-auto px-6 py-10 md:px-14 md:py-14 select-text">
          <div className={`mx-auto space-y-8 ${isImmersiveMode ? 'max-w-3xl text-lg' : 'max-w-2xl text-base'}`}>
            
            {/* Header Letterhead */}
            <div className="text-center flex flex-col items-center border-b-2 border-double border-slate-300 pb-8 select-none">
              <OfficialSeal size="lg" className="mb-4 shadow-none" />
              <h1 className="text-2xl font-bold tracking-widest font-display text-[#002d62]">
                THE WHITE HOUSE
              </h1>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#c5a059] font-sans font-bold">
                WASHINGTON
              </p>
              
              <div className="w-full flex justify-between items-center mt-6 text-[10px] md:text-[11px] font-bold text-slate-500 uppercase tracking-widest font-sans px-1">
                <span>FOR IMMEDIATE RELEASE</span>
                <span>{article.date}</span>
              </div>
            </div>

            {/* Document Type Badge */}
            <div className="text-center">
              <span className="text-xs font-black uppercase tracking-[0.25em] text-[#c5a059] border-y-2 border-[#c5a059]/40 py-1.5 px-6 inline-block">
                {article.category}
              </span>
            </div>

            {/* Document Title */}
            <h2 className={`font-extrabold text-[#0a1f44] leading-tight text-center font-serif tracking-tight ${isImmersiveMode ? 'text-3xl md:text-5xl' : 'text-2xl md:text-4xl'}`}>
              {article.title}
            </h2>

            {/* Document Meta Indicators */}
            <div className="flex justify-center gap-6 text-xs text-slate-400 font-sans font-semibold border-b border-slate-100 pb-5">
              <span className="flex items-center gap-1">
                <Calendar size={13} className="text-[#c5a059]" />
                {article.date} {article.time && `at ${article.time}`}
              </span>
              <span className="flex items-center gap-1">
                <User size={13} className="text-[#c5a059]" />
                {article.author}
              </span>
            </div>

            {/* Real text contents formatted beautifully */}
            <div className={`text-slate-800 leading-relaxed font-serif whitespace-pre-wrap space-y-6 ${isImmersiveMode ? 'text-base md:text-lg' : 'text-sm md:text-base'}`}>
              {article.content}
            </div>

            {/* Interactive cursive block quote if exists */}
            {article.cursiveQuote && (
              <div className="my-8 p-6 bg-slate-50 border-l-4 border-l-[#c5a059] border border-slate-200 rounded-r-md">
                <p className="text-2xl text-[#002d62] font-cursive leading-relaxed">
                  "{article.cursiveQuote}"
                </p>
              </div>
            )}

            {/* Sign-off Signature */}
            {article.signatureName && (
              <div className="pt-8 border-t border-slate-200 flex flex-col items-end select-none">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">
                  In Witness Whereof,
                </span>
                <div className="text-3xl text-[#c5a059] font-cursive py-2 px-6 border-b-2 border-dotted border-[#c5a059]/40 font-medium rotate-[-2deg]">
                  {article.signatureName}
                </div>
                <span className="text-[11px] font-bold text-slate-700 font-sans uppercase tracking-wider mt-1.5">
                  {article.author}
                </span>
                <span className="text-[9px] text-slate-400 font-sans uppercase mt-0.5">
                  United States Administration
                </span>
              </div>
            )}

          </div>
        </div>

        {/* Official Bottom Disclaimer Seal */}
        <div className="bg-[#001026]/5 py-4 border-t border-slate-200 text-center select-none shrink-0">
          <p className="text-[10px] text-slate-400 font-sans font-medium uppercase tracking-widest flex items-center justify-center gap-1.5">
            <HeartHandshake size={12} className="text-[#c5a059]" />
            Veritable Digital Archive of the Executive Branch
          </p>
        </div>
      </div>
    </div>
  );
}
