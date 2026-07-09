import React, { useState } from 'react';
import { Article } from '../types';
import { Send, CheckCircle2, ChevronRight, FileText, Newspaper } from 'lucide-react';

interface BriefingSidebarProps {
  articles: Article[];
  onReadArticle: (article: Article) => void;
  selectedCategoryFilter: string;
  setSelectedCategoryFilter: (category: string) => void;
}

export default function BriefingSidebar({
  articles,
  onReadArticle,
  selectedCategoryFilter,
  setSelectedCategoryFilter
}: BriefingSidebarProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const categories = ['All', 'Statement', 'Executive Order', 'Presidential Proclamation', 'Press Briefing', 'Remarks'];

  const filteredArticles = selectedCategoryFilter === 'All'
    ? articles
    : articles.filter(art => art.category === selectedCategoryFilter);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }

    // Save subscriber state to localStorage
    const savedSubscribers = JSON.parse(localStorage.getItem('wh_subscribers') || '[]');
    savedSubscribers.push({ email, date: new Date().toISOString() });
    localStorage.setItem('wh_subscribers', JSON.stringify(savedSubscribers));

    setIsSubscribed(true);
    setEmail('');
  };

  const getCategoryBadgeClass = (category: Article['category']) => {
    switch (category) {
      case 'Executive Order':
        return 'text-[#8b5cf6] bg-purple-50 border-purple-200';
      case 'Presidential Proclamation':
        return 'text-[#d97706] bg-amber-50 border-amber-200';
      case 'Press Briefing':
        return 'text-[#2563eb] bg-blue-50 border-blue-200';
      case 'Remarks':
        return 'text-[#10b981] bg-emerald-50 border-emerald-200';
      default:
        return 'text-[#002d62] bg-slate-50 border-slate-200';
    }
  };

  return (
    <aside id="wh-briefing-sidebar" className="bg-[#f8fafc] border-l border-slate-200 flex flex-col h-full overflow-hidden">
      
      {/* Category filters tab */}
      <div className="p-4 border-b border-slate-200 bg-white">
        <h3 className="text-xs font-bold text-[#002d62] uppercase tracking-wider mb-2 flex items-center gap-1.5 font-sans">
          <Newspaper size={13} className="text-[#c5a059]" />
          Filter Briefing Room
        </h3>
        <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-thin">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategoryFilter(cat)}
              className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase whitespace-nowrap transition-all cursor-pointer ${
                selectedCategoryFilter === cat
                  ? 'bg-[#002d62] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'Presidential Proclamation' ? 'Proclamations' : cat === 'Executive Order' ? 'Orders' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Briefings List */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        <h3 className="text-[#002d62] text-sm font-bold uppercase tracking-widest border-b-2 border-[#002d62] pb-1.5 flex items-center justify-between">
          <span>Briefing Room Feed</span>
          <span className="text-[10px] text-slate-400 font-sans font-medium uppercase tracking-tight">
            ({filteredArticles.length} documents)
          </span>
        </h3>
        
        <div className="space-y-5 divide-y divide-slate-100">
          {filteredArticles.map((article, idx) => (
            <article 
              key={article.id} 
              className={`group text-left pt-4 first:pt-0 cursor-pointer ${idx === 0 ? '' : 'mt-4'}`}
              onClick={() => onReadArticle(article)}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded border ${getCategoryBadgeClass(article.category)}`}>
                  {article.category}
                </span>
                {article.time && (
                  <span className="text-[10px] text-slate-400 font-sans font-medium">
                    • {article.time}
                  </span>
                )}
              </div>

              <h4 className="text-sm font-bold text-slate-800 group-hover:text-[#002d62] leading-snug transition-colors line-clamp-3 font-serif">
                {article.title}
              </h4>
              
              <div className="flex justify-between items-center mt-2.5">
                <span className="text-[10px] text-slate-500 font-sans font-medium">
                  {article.date}
                </span>
                <span className="text-[10px] text-[#c5a059] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-0.5">
                  View Document <ChevronRight size={10} />
                </span>
              </div>
            </article>
          ))}

          {filteredArticles.length === 0 && (
            <div className="text-center py-12 text-slate-400 font-serif italic">
              No matching publications found under this category.
            </div>
          )}
        </div>
      </div>
      
      {/* Newsletter signup container */}
      <div className="bg-[#002d62] p-5 text-white border-t border-[#c5a059]/40 shrink-0">
        <h5 className="text-[11px] font-bold uppercase tracking-widest mb-2 text-[#c5a059]">
          Join the Press Briefing
        </h5>
        <p className="text-[10px] text-slate-300 mb-3.5 leading-relaxed font-sans font-medium">
          Subscribe to receive direct statements, executive orders, and proclamations from the White House Press Desk.
        </p>
        
        {isSubscribed ? (
          <div className="bg-white/10 p-3 rounded border border-[#c5a059]/30 flex items-center gap-2.5">
            <CheckCircle2 className="text-[#c5a059] shrink-0" size={20} />
            <div className="text-left">
              <p className="text-xs font-bold text-white uppercase tracking-wider">Subscribed</p>
              <p className="text-[9px] text-slate-300">You have been enrolled in the White House Archive initiative.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="flex border border-white/20 rounded overflow-hidden shadow-inner focus-within:border-[#c5a059] transition-colors">
            <input 
              id="wh-newsletter-email"
              type="email" 
              placeholder="Email Address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/5 p-2 text-xs flex-1 outline-none text-white placeholder-slate-400 focus:bg-white/10"
              required
            />
            <button 
              id="wh-newsletter-subscribe-btn"
              type="submit" 
              className="bg-[#c5a059] text-white px-3 hover:bg-[#b08b47] active:bg-[#977332] text-[10px] font-bold uppercase flex items-center justify-center cursor-pointer transition-colors"
            >
              <Send size={12} />
            </button>
          </form>
        )}
      </div>

    </aside>
  );
}
