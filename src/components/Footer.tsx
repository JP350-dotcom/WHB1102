import React, { useState } from 'react';
import { Shield, Sparkles, Building2, EyeOff } from 'lucide-react';

export default function Footer() {
  const [modalType, setModalType] = useState<'privacy' | 'accessibility' | 'contact' | null>(null);

  const renderModal = () => {
    if (!modalType) return null;

    const modalContent = {
      privacy: {
        title: 'Privacy Policy & Information Protection',
        content: `This blog is a client-side briefing room simulation. Under the Federal Digital Communications Guidelines:\n\n1. No Personal Information Is Harvested: Any email addresses entered into the briefing newsletter box are processed and saved strictly within your browser's local sandbox storage (localStorage) and never transmitted to external servers.\n\n2. Analytical Data: No tracking beacons, surveillance scripts, or corporate telemetry trackers are loaded. We value user sovereignty and complete visual transparency.\n\n3. Secure Access: Connection is secured via end-to-end SSL encryption standards.`
      },
      accessibility: {
        title: 'Accessibility & Section 508 Statement',
        content: `We are committed to making this digital press desk accessible to all citizens, including individuals with disabilities, in compliance with Section 508 of the Rehabilitation Act.\n\nKey accommodations implemented:\n\n1. High Contrast: Strict color choices featuring deep navy (#002d62) against clean off-white (#fcfbf9) to ensure legible contrast levels exceeding WCAG AAA specifications.\n\n2. Font Scaling: Fluid, responsive layouts built with Tailwind CSS allowing full zooming without structural distortion.\n\n3. Keyboard Navigation: Optimized interactive structures allowing tab indices and focused selection of documents and interactive controls.`
      },
      contact: {
        title: 'Contact the Press Secretary Office',
        content: `For inquiries, feedback, or archive retrieval requests regarding the National Blog Initiative:\n\n• Location: 1600 Pennsylvania Avenue NW, Washington, D.C. 20500\n• Telephone: (202) 456-1111\n• Virtual Desk: Submit messages directly via our sandbox console. The Chief Press Secretary monitors standard localStorage buffers for community input.\n\nThank you for participating in the digital preservation of civic knowledge.`
      }
    }[modalType];

    return (
      <div id="wh-footer-modal" className="fixed inset-0 bg-[#001026]/80 flex items-center justify-center p-4 z-50 animate-fade-in">
        <div className="bg-[#fcfbf9] border-2 border-[#c5a059] p-6 max-w-lg w-full rounded-md shadow-2xl relative">
          <h4 className="text-base font-bold font-display text-[#002d62] border-b border-slate-200 pb-3 mb-4 uppercase tracking-wider">
            {modalContent.title}
          </h4>
          <p className="text-slate-700 text-xs md:text-sm leading-relaxed whitespace-pre-wrap font-serif mb-6">
            {modalContent.content}
          </p>
          <div className="flex justify-end">
            <button
              onClick={() => setModalType(null)}
              className="px-4 py-1.5 bg-[#002d62] hover:bg-[#001026] text-white text-xs font-semibold rounded uppercase tracking-wider transition-all cursor-pointer border border-transparent hover:border-[#c5a059]"
            >
              Close Information
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <footer id="wh-footer" className="bg-[#001a3d] text-white py-8 px-6 border-t border-white/10 shrink-0 mt-auto select-none">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] md:text-xs text-white/75 font-medium">
        
        {/* Copyright info */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-bold tracking-widest uppercase">
            THE WHITE HOUSE BLOG
          </span>
          <span className="opacity-60 text-[10px] font-sans">
            Copyright © {new Date().getFullYear()} • Simulation of the United States Executive Branch
          </span>
        </div>

        {/* Legal and information links */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 uppercase tracking-widest text-[10px] md:text-[11px]">
          <button 
            onClick={() => setModalType('privacy')}
            className="hover:text-[#c5a059] hover:underline cursor-pointer transition-all"
          >
            Privacy Policy
          </button>
          <button 
            onClick={() => setModalType('accessibility')}
            className="hover:text-[#c5a059] hover:underline cursor-pointer transition-all"
          >
            Accessibility Statement
          </button>
          <button 
            onClick={() => setModalType('contact')}
            className="hover:text-[#c5a059] hover:underline cursor-pointer transition-all"
          >
            Contact Us
          </button>
        </div>

      </div>

      {/* Embedded footer modals */}
      {renderModal()}
    </footer>
  );
}
