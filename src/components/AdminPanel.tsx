import React, { useState, useEffect } from 'react';
import { Article } from '../types';
import { PlusCircle, Save, Edit3, Trash2, Check, RefreshCw, AlertCircle, FileText } from 'lucide-react';

interface AdminPanelProps {
  articles: Article[];
  onAddArticle: (article: Article) => void;
  onUpdateArticle: (article: Article) => void;
  onDeleteArticle: (id: string) => void;
  onResetToDefaults: () => void;
}

export default function AdminPanel({
  articles,
  onAddArticle,
  onUpdateArticle,
  onDeleteArticle,
  onResetToDefaults
}: AdminPanelProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Article['category']>('Statement');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('The President');
  const [signatureName, setSignatureName] = useState('George Washington Bennett');
  const [cursiveQuote, setCursiveQuote] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [time, setTime] = useState('');

  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleEditSelect = (article: Article) => {
    setEditingId(article.id);
    setTitle(article.title);
    setCategory(article.category);
    setContent(article.content);
    setAuthor(article.author);
    setSignatureName(article.signatureName || '');
    setCursiveQuote(article.cursiveQuote || '');
    setIsFeatured(!!article.isFeatured);
    setTime(article.time || '');
  };

  const handleClearForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Statement');
    setContent('');
    setAuthor('The President');
    setSignatureName('George Washington Bennett');
    setCursiveQuote('');
    setIsFeatured(false);
    setTime('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      alert('Title and Content are required to submit an official statement.');
      return;
    }

    // format today's date if empty
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });

    const articleData: Article = {
      id: editingId || `art-${Date.now()}`,
      title: title.trim(),
      category,
      content: content.trim(),
      date: editingId ? articles.find(a => a.id === editingId)?.date || formattedDate : formattedDate,
      time: time.trim() || undefined,
      author: author.trim(),
      signatureName: signatureName.trim() || undefined,
      cursiveQuote: cursiveQuote.trim() || undefined,
      isFeatured: isFeatured
    };

    if (editingId) {
      onUpdateArticle(articleData);
      setNotification('Official statement updated successfully.');
    } else {
      onAddArticle(articleData);
      setNotification('Official statement published successfully.');
    }

    handleClearForm();
  };

  // Pre-fill fields with realistic content when category changes to give inspiration
  const applyTemplate = (selectedCategory: Article['category']) => {
    setCategory(selectedCategory);
    if (selectedCategory === 'Executive Order') {
      setTitle('Executive Order on Advancing National Digital Infrastructure');
      setAuthor('The President');
      setSignatureName('George Washington Bennett');
      setCursiveQuote('Let us build roads and networks that link every citizen to tomorrow.');
      setContent(`By the authority vested in me as President by the Constitution and the laws of the United States of America, it is hereby ordered as follows:\n\nSection 1. Policy. Our nation thrives when open pathways of innovation and security are provided to all. This order establishes standard federal initiatives for digital excellence.\n\nSection 2. Implementation. The Federal Secretary shall initiate broad oversight programs targeting public data protection and rural broadband connectivity.\n\nSection 3. Accountability. Reporting shall compile quarterly milestones for full public evaluation.`);
    } else if (selectedCategory === 'Presidential Proclamation') {
      setTitle('Presidential Proclamation on National Information Access Day');
      setAuthor('The President');
      setSignatureName('George Washington Bennett');
      setCursiveQuote('In truth we anchor our freedom; in education we cultivate our future.');
      setContent(`A Proclamation\n\nHistorically, the strength of a true democracy lies within the informed participation of its citizens. Access to verified, objective records is the shield against ignorance and the forge of civic cohesion.\n\nNow, Therefore, I, the President, do hereby proclaim National Information Access Day. I call upon all citizens to celebrate by visiting public archives, digital libraries, and supporting free academic dissemination across our regions.`);
    } else if (selectedCategory === 'Press Briefing') {
      setTitle('Press Briefing by Press Secretary on Climate Resilience Measures');
      setAuthor('Press Secretary');
      setSignatureName('Eleanor Vance');
      setCursiveQuote('We face global shifts with localized strength, ensuring no town fights alone.');
      setContent(`THE BRIEFING ROOM\n\n12:00 P.M. EST\n\nMS. VANCE: Good afternoon. Today the administration releases a state-by-state funding grid detailing our resilience investments against severe weather patterns.\n\nThese funds will reinforce seawalls, modernize urban drainage pipelines, and support farmers transitioning to climate-resilient crop cycles.\n\nQ: How is this funding being distributed?\n\nMS. VANCE: Priority is given to rural coastal sectors and communities with direct historical vulnerabilities to catastrophic flooding.`);
    } else if (selectedCategory === 'Remarks') {
      setTitle('Remarks by the President to the National Association of Educators');
      setAuthor('The President');
      setSignatureName('George Washington Bennett');
      setCursiveQuote('To teach is to touch the future of our democracy.');
      setContent(`THE CONVENTION HALL\n\nCHICAGO, ILLINOIS\n\nTHE PRESIDENT: My fellow citizens, there is no profession more noble or crucial to our collective tomorrow than the guiding of young minds.\n\nWe are here to announce new grants boosting educator compensation and upgrading state-of-the-art technological laboratories inside public classrooms.\n\nWe must honor our teachers, support our school staff, and pledge never to let the promise of quality public education wither.`);
    } else {
      setTitle('Statement from the President on New Bilateral Trade Agreements');
      setAuthor('The President');
      setSignatureName('George Washington Bennett');
      setCursiveQuote('Fair trade empowers workers, protects environments, and sustains prosperity.');
      setContent(`The economic agreements finalized today represent a major win for domestic manufacturing and small agricultural producers.\n\nThis framework secures strict labor guarantees, protects intellectual property, and lowers tariff barriers for our critical exports. It represents a model for fair, mutually beneficial commerce in the Pacific rim.`);
    }
  };

  return (
    <div id="wh-admin-panel" className="bg-white border-b-2 border-slate-300 shadow-lg p-6 max-w-6xl mx-auto my-4 rounded-md">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-200 pb-4 mb-6">
        <div>
          <h2 className="text-xl font-bold font-display text-[#002d62] flex items-center gap-2">
            <PlusCircle className="text-[#c5a059]" />
            Oval Office Press Briefing Desk
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-sans">
            Author and publish official statements, executive orders, proclamations, and remarks.
          </p>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0">
          <button
            id="wh-reset-defaults-btn"
            onClick={() => {
              if (confirm('Are you sure you want to reset the blog to the original default articles? Your custom edits will be deleted.')) {
                onResetToDefaults();
                setNotification('Blog reset to official archives.');
              }
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider cursor-pointer border border-slate-200 transition-all"
          >
            <RefreshCw size={13} />
            Reset Archives
          </button>
        </div>
      </div>

      {notification && (
        <div className="mb-4 p-3 bg-emerald-50 text-emerald-800 border-l-4 border-emerald-500 text-xs flex items-center gap-2 rounded shadow-sm">
          <Check size={16} />
          <span className="font-medium">{notification}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Publish/Edit Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-4">
          <div className="bg-[#f8fafc] p-4 rounded-md border border-slate-200 space-y-4">
            <h3 className="text-xs font-bold text-[#002d62] uppercase tracking-wider mb-2 flex items-center gap-1">
              <FileText size={14} className="text-[#c5a059]" />
              {editingId ? 'Edit Draft Statement' : 'Prepare New Official Proclamation'}
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Official Category</label>
                <select
                  id="wh-input-category"
                  value={category}
                  onChange={(e) => applyTemplate(e.target.value as Article['category'])}
                  className="w-full text-xs p-2 rounded bg-white border border-slate-300 focus:border-[#c5a059] outline-none text-slate-800 font-medium"
                >
                  <option value="Statement">Statement</option>
                  <option value="Executive Order">Executive Order</option>
                  <option value="Presidential Proclamation">Presidential Proclamation</option>
                  <option value="Press Briefing">Press Briefing</option>
                  <option value="Remarks">Remarks</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Official Speaker / Author</label>
                <input
                  id="wh-input-author"
                  type="text"
                  placeholder="e.g. The President"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full text-xs p-2 rounded bg-white border border-slate-300 focus:border-[#c5a059] outline-none text-slate-800 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Cursive Signature Name</label>
                <input
                  id="wh-input-signature"
                  type="text"
                  placeholder="e.g. George W. Bennett"
                  value={signatureName}
                  onChange={(e) => setSignatureName(e.target.value)}
                  className="w-full text-xs p-2 rounded bg-white border border-slate-300 focus:border-[#c5a059] outline-none text-slate-800 font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Specific Time (Optional)</label>
                <input
                  id="wh-input-time"
                  type="text"
                  placeholder="e.g. 2:45 PM EST"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full text-xs p-2 rounded bg-white border border-slate-300 focus:border-[#c5a059] outline-none text-slate-800"
                />
              </div>

              <div className="flex items-center pt-5">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    id="wh-input-featured"
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-[#002d62] border-slate-300 focus:ring-[#c5a059]"
                  />
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                    Set as Featured Hero Article
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Cursive Callout Quote (Optional)</label>
              <input
                id="wh-input-quote"
                type="text"
                placeholder="A beautiful cursive quotation displayed in a highlighted gold-bordered box"
                value={cursiveQuote}
                onChange={(e) => setCursiveQuote(e.target.value)}
                className="w-full text-xs p-2 rounded bg-white border border-slate-300 focus:border-[#c5a059] outline-none text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Official Document Title</label>
              <input
                id="wh-input-title"
                type="text"
                placeholder="Enter title of the statement or order"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-sm font-semibold p-2.5 rounded bg-white border border-slate-300 focus:border-[#c5a059] outline-none text-slate-900"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-slate-600">Official Document Content</label>
                <span className="text-[10px] text-slate-400 font-serif italic">Use standard paragraphs or headers.</span>
              </div>
              <textarea
                id="wh-input-content"
                placeholder="Draft the official body text of the statement..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full text-sm p-3 rounded bg-white border border-slate-300 focus:border-[#c5a059] outline-none text-slate-800 font-serif h-56 leading-relaxed"
                required
              />
            </div>

            <div className="flex gap-2 justify-end">
              {editingId && (
                <button
                  type="button"
                  onClick={handleClearForm}
                  className="px-4 py-2 rounded text-xs font-bold text-slate-500 bg-slate-200 hover:bg-slate-300 uppercase tracking-wider transition-all cursor-pointer"
                >
                  Cancel Draft
                </button>
              )}
              <button
                id="wh-submit-proclamation-btn"
                type="submit"
                className="flex items-center gap-1.5 px-5 py-2 rounded text-xs font-bold text-white bg-[#002d62] hover:bg-[#001a3d] border border-transparent hover:border-[#c5a059] uppercase tracking-wider shadow-md transition-all cursor-pointer"
              >
                <Save size={14} />
                {editingId ? 'Seal and Save Changes' : 'Seal and Publish Statement'}
              </button>
            </div>
          </div>
        </form>

        {/* Existing Articles Manager list */}
        <div className="lg:col-span-4 flex flex-col h-[520px] bg-slate-50 border border-slate-200 p-4 rounded-md">
          <h3 className="text-xs font-bold text-[#002d62] uppercase tracking-wider border-b border-slate-200 pb-2 mb-3">
            Briefing Archives ({articles.length})
          </h3>
          <div className="flex-1 overflow-y-auto space-y-2 pr-1">
            {articles.map((article) => (
              <div
                key={article.id}
                className={`p-3 rounded border text-left flex justify-between items-start gap-2 bg-white ${
                  article.isFeatured ? 'border-l-4 border-l-[#c5a059] border-slate-200' : 'border-slate-200'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[9px] font-bold text-[#002d62] uppercase tracking-tight">
                      {article.category}
                    </span>
                    {article.isFeatured && (
                      <span className="text-[8px] bg-[#c5a059]/10 text-[#c5a059] font-extrabold px-1.5 py-0.5 rounded uppercase">
                        Hero
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 truncate mt-0.5" title={article.title}>
                    {article.title}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-sans mt-0.5">
                    {article.date}
                  </p>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button
                    onClick={() => handleEditSelect(article)}
                    className="p-1 rounded text-slate-500 hover:bg-slate-100 hover:text-[#002d62] cursor-pointer"
                    title="Edit Briefing"
                  >
                    <Edit3 size={12} />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete the publication: "${article.title}"?`)) {
                        onDeleteArticle(article.id);
                        setNotification('Briefing removed from official archive.');
                        if (editingId === article.id) handleClearForm();
                      }
                    }}
                    className="p-1 rounded text-slate-500 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                    title="Delete Briefing"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))}
            {articles.length === 0 && (
              <div className="text-center py-12 text-slate-400">
                <AlertCircle size={28} className="mx-auto mb-2 opacity-50" />
                <p className="text-xs font-semibold font-serif italic">No statements in public archive.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
