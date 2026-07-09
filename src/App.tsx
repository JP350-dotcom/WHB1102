import React, { useState, useEffect, useMemo } from 'react';
import { Article } from './types';
import { INITIAL_ARTICLES } from './data';
import Header from './components/Header';
import AdminPanel from './components/AdminPanel';
import FeaturedArticle from './components/FeaturedArticle';
import BriefingSidebar from './components/BriefingSidebar';
import ArticleReader from './components/ArticleReader';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Newspaper, Shield, ArrowRight, BookOpen, Clock } from 'lucide-react';

export default function App() {
  // Load initial articles from localStorage if present, otherwise seed
  const [articles, setArticles] = useState<Article[]>(() => {
    const saved = localStorage.getItem('wh_blog_articles');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved articles, using defaults', e);
      }
    }
    return INITIAL_ARTICLES;
  });

  // Save articles to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('wh_blog_articles', JSON.stringify(articles));
  }, [articles]);

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('All');

  // Find the currently active/selected article for full-reading view
  const activeReadingArticle = useMemo(() => {
    if (!selectedArticleId) return null;
    return articles.find(art => art.id === selectedArticleId) || null;
  }, [articles, selectedArticleId]);

  // Determine which article should be the featured hero on the left
  // It's either explicitly marked as isFeatured, or the newest one if none are marked
  const featuredArticle = useMemo(() => {
    const explicitlyFeatured = articles.find(art => art.isFeatured);
    if (explicitlyFeatured) return explicitlyFeatured;
    
    // Otherwise return the first/newest article
    return articles[0] || null;
  }, [articles]);

  // Handle article actions
  const handleAddArticle = (newArticle: Article) => {
    // If the new article is featured, unset featured status of all existing ones
    let updatedArticles = [...articles];
    if (newArticle.isFeatured) {
      updatedArticles = updatedArticles.map(art => ({ ...art, isFeatured: false }));
    }
    setArticles([newArticle, ...updatedArticles]);
  };

  const handleUpdateArticle = (updatedArticle: Article) => {
    let updatedArticles = articles.map(art => 
      art.id === updatedArticle.id ? updatedArticle : art
    );

    // If the updated article is set to featured, unset other featured ones
    if (updatedArticle.isFeatured) {
      updatedArticles = updatedArticles.map(art => 
        art.id === updatedArticle.id ? art : { ...art, isFeatured: false }
      );
    }
    setArticles(updatedArticles);
    
    // If we're currently reading this article, update the active state too
    if (selectedArticleId === updatedArticle.id) {
      setSelectedArticleId(updatedArticle.id);
    }
  };

  const handleDeleteArticle = (id: string) => {
    setArticles(articles.filter(art => art.id !== id));
    if (selectedArticleId === id) {
      setSelectedArticleId(null);
    }
  };

  const handleResetToDefaults = () => {
    setArticles(INITIAL_ARTICLES);
    setSelectedArticleId(null);
    setIsAdminOpen(false);
    localStorage.removeItem('wh_blog_articles');
  };

  // Filter articles for search query (category filtering is handled within the sidebar)
  const searchedArticles = useMemo(() => {
    if (!searchQuery.trim()) return articles;
    const query = searchQuery.toLowerCase();
    return articles.filter(art => 
      art.title.toLowerCase().includes(query) || 
      art.content.toLowerCase().includes(query) ||
      art.category.toLowerCase().includes(query) ||
      (art.cursiveQuote && art.cursiveQuote.toLowerCase().includes(query))
    );
  }, [articles, searchQuery]);

  // Select/Click an article to read
  const handleReadArticle = (article: Article) => {
    setSelectedArticleId(article.id);
    // Smooth scroll to reader/main content on mobile
    const contentElement = document.getElementById('main-content-split');
    if (contentElement) {
      contentElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans overflow-x-hidden text-slate-800">
      
      {/* Top Header Section */}
      <Header 
        isAdminOpen={isAdminOpen} 
        setIsAdminOpen={setIsAdminOpen} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Page Content Body */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6">
        
        {/* Animated Oval Office Briefing Admin Drawer */}
        <AnimatePresence>
          {isAdminOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="overflow-hidden w-full shrink-0"
            >
              <AdminPanel
                articles={articles}
                onAddArticle={handleAddArticle}
                onUpdateArticle={handleUpdateArticle}
                onDeleteArticle={handleDeleteArticle}
                onResetToDefaults={handleResetToDefaults}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Press Room Section Title Banner */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-[#002d62]/10 pb-4 pt-1 select-none">
          <div>
            <span className="text-[10px] font-black text-[#c5a059] uppercase tracking-[0.25em] block mb-1">
              THE WHITE HOUSE PRESS DESK
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold font-serif text-[#002d62] uppercase tracking-tight">
              Press Room
            </h2>
          </div>
          <p className="text-xs text-slate-500 italic mt-2 md:mt-0 max-w-sm md:max-w-md font-serif text-left md:text-right leading-relaxed">
            Authorized presidential releases, media briefings, and official executive statements published in real-time.
          </p>
        </div>

        {/* Central Bento Grid Section */}
        <div 
          id="main-content-split"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white shadow-xl rounded-lg border border-slate-200 overflow-hidden min-h-[700px]"
        >
          {/* LEFT 8 COLUMNS: MAIN FEATURED HERO VIEW OR ACTIVE MEMORANDUM READER */}
          <div className="lg:col-span-8 flex flex-col h-[700px] md:h-[800px] overflow-hidden">
            <AnimatePresence mode="wait">
              {activeReadingArticle ? (
                <motion.div
                  key={`reader-${activeReadingArticle.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25 }}
                  className="h-full flex flex-col"
                >
                  <ArticleReader 
                    article={activeReadingArticle} 
                    onClose={() => setSelectedArticleId(null)} 
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={`featured-${featuredArticle?.id || 'none'}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="h-full flex flex-col"
                >
                  <FeaturedArticle 
                    article={featuredArticle} 
                    onReadMore={handleReadArticle} 
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT 4 COLUMNS: SYSTEM BRIEFING ROOM FEED & ACTIONS */}
          <div className="lg:col-span-4 h-[700px] md:h-[800px] overflow-hidden flex flex-col">
            <BriefingSidebar 
              articles={searchedArticles} 
              onReadArticle={handleReadArticle}
              selectedCategoryFilter={selectedCategoryFilter}
              setSelectedCategoryFilter={setSelectedCategoryFilter}
            />
          </div>

        </div>

        {/* Additional Decorative Trust Badge Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4 mt-4 border-t border-slate-200 text-center select-none">
          <div className="flex flex-col items-center p-4 bg-slate-50 rounded border border-slate-100">
            <Shield className="text-[#c5a059] mb-2" size={24} />
            <h4 className="text-xs font-bold text-[#002d62] uppercase tracking-wider mb-1">
              Federal Integrity
            </h4>
            <p className="text-[10px] text-slate-500 max-w-[240px] leading-relaxed">
              Every document undergoes structural proofreading and validation under the National Archives guidelines.
            </p>
          </div>

          <div className="flex flex-col items-center p-4 bg-slate-50 rounded border border-slate-100">
            <Clock className="text-[#c5a059] mb-2" size={24} />
            <h4 className="text-xs font-bold text-[#002d62] uppercase tracking-wider mb-1">
              Immediate Transmission
            </h4>
            <p className="text-[10px] text-slate-500 max-w-[240px] leading-relaxed">
              Press briefings and proclamations are serialized and published live directly from the Oval Office workbench.
            </p>
          </div>

          <div className="flex flex-col items-center p-4 bg-slate-50 rounded border border-slate-100">
            <BookOpen className="text-[#c5a059] mb-2" size={24} />
            <h4 className="text-xs font-bold text-[#002d62] uppercase tracking-wider mb-1">
              Public Ledger
            </h4>
            <p className="text-[10px] text-slate-500 max-w-[240px] leading-relaxed">
              Maintained with persistent storage arrays ensuring accessibility of administrative records for all citizens.
            </p>
          </div>
        </div>

      </main>

      {/* Official White House Footer */}
      <Footer />

    </div>
  );
}
