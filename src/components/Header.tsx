import React, { useState } from 'react';
import OfficialSeal from './OfficialSeal';
import { ShieldCheck, ChevronDown, ChevronUp, Search, NotebookPen, HelpCircle } from 'lucide-react';

interface HeaderProps {
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({ isAdminOpen, setIsAdminOpen, searchQuery, setSearchQuery }: HeaderProps) {
  const [isBannerExplanationOpen, setIsBannerExplanationOpen] = useState(false);

  return (
    <header id="wh-header" className="flex flex-col w-full shrink-0 z-40">
      {/* Top Government Official Banner */}
      <div className="bg-[#001a3d] text-white text-[11px] flex flex-col items-center border-b border-white/10 select-none">
        <div className="max-w-6xl w-full px-6 py-1.5 flex justify-between items-center flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5 items-center bg-white/10 px-1 py-0.5 rounded">
              <span className="w-2 h-3 bg-blue-600 block rounded-sm"></span>
              <span className="w-2 h-3 bg-white block rounded-sm"></span>
              <span className="w-2 h-3 bg-red-600 block rounded-sm"></span>
            </div>
            <span className="tracking-wider uppercase opacity-85 font-medium text-[10px] md:text-[11px]">
              An official website of the Bennett administration
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              id="wh-banner-toggle"
              onClick={() => setIsBannerExplanationOpen(!isBannerExplanationOpen)}
              className="text-[10px] uppercase tracking-wider text-[#c5a059] font-semibold hover:underline flex items-center gap-1 cursor-pointer transition-all focus:outline-none"
            >
              Here’s how you know {isBannerExplanationOpen ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
            <span className="text-white/20 select-none">|</span>
            <button
              id="wh-admin-toggle"
              onClick={() => setIsAdminOpen(!isAdminOpen)}
              className="text-[#c5a059]/40 hover:text-[#c5a059] transition-all p-0.5 rounded cursor-pointer focus:outline-none"
              title="Official Ledger Verification"
            >
              <ShieldCheck size={13} />
            </button>
          </div>
        </div>

        {/* Banner Expanded Info Block */}
        {isBannerExplanationOpen && (
          <div className="bg-[#001026] text-white/95 w-full border-t border-white/5 py-4 px-6 transition-all duration-300">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
              <div className="flex gap-3">
                <ShieldCheck className="text-[#c5a059] shrink-0" size={18} />
                <div>
                  <h4 className="font-bold text-[#c5a059] mb-1">Official websites use .gov</h4>
                  <p className="opacity-80">
                    A <strong>.gov</strong> website belongs to an official government organization in the United States. This blog operates as an authorized briefing simulation of the executive branch.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <ShieldCheck className="text-[#c5a059] shrink-0" size={18} />
                <div>
                  <h4 className="font-bold text-[#c5a059] mb-1">Secure .gov websites use HTTPS</h4>
                  <p className="opacity-80">
                    The <strong>https://</strong> ensures that you are connecting to the official website and that any information you provide is encrypted and transmitted securely.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Navigation Header */}
      <div className="bg-[#002d62] text-white py-4 md:py-6 px-6 shadow-md border-b-4 border-[#c5a059]/80">
        <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo Brand Block */}
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => { setIsAdminOpen(false); setSearchQuery(''); }}>
            <OfficialSeal size="md" className="hover:scale-105 transition-transform" />
            <div className="border-l border-white/20 pl-4 h-12 flex flex-col justify-center select-none">
              <h1 className="text-xl md:text-2xl font-bold tracking-tight font-display text-white">
                THE WHITE HOUSE
              </h1>
              <p className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] text-[#c5a059] font-sans font-semibold">
                WASHINGTON
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative w-full max-w-xs md:mx-4">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/50">
              <Search size={14} />
            </div>
            <input
              id="wh-search-input"
              type="text"
              placeholder="Search statements, proclamations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 hover:bg-white/15 focus:bg-white text-white focus:text-[#002d62] placeholder-white/70 focus:placeholder-slate-400 pl-9 pr-4 py-1.5 rounded text-xs transition-all border border-white/10 focus:border-[#c5a059] outline-none"
            />
          </div>

        </div>
      </div>

      {/* Subnavigation Bar */}
      <div className="bg-white border-b border-slate-200/85 text-[#002d62] py-2.5 px-6 hidden md:block select-none">
        <div className="max-w-6xl w-full mx-auto flex justify-between items-center">
          <nav className="flex items-center gap-10 text-[13px] font-bold uppercase tracking-wider font-sans">
            <span className="hover:text-[#c5a059] cursor-pointer transition-colors relative py-1 group">
              The Administration
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#c5a059] transition-all group-hover:w-full"></span>
            </span>
            <span className="hover:text-[#c5a059] cursor-pointer transition-colors relative py-1 group">
              Domestic Policy
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#c5a059] transition-all group-hover:w-full"></span>
            </span>
            <span className="hover:text-[#c5a059] cursor-pointer transition-colors relative py-1 group">
              Press Room
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#c5a059] transition-all group-hover:w-full"></span>
            </span>
            <span className="hover:text-[#c5a059] cursor-pointer transition-colors relative py-1 group">
              Visit the White House
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#c5a059] transition-all group-hover:w-full"></span>
            </span>
          </nav>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.15em] text-[#002d62]/80 font-bold font-sans">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
            </span>
            LIVE BRIEFING PROTOCOL
          </div>
        </div>
      </div>
    </header>
  );
}
