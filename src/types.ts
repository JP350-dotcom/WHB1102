export interface Article {
  id: string;
  title: string;
  content: string;
  category: 'Press Briefing' | 'Statement' | 'Remarks' | 'Executive Order' | 'Presidential Proclamation';
  date: string; // ISO date or formatted date (e.g., "July 8, 2026")
  time?: string; // (e.g., "2:45 PM EST")
  author: string; // "The President", "Press Secretary", etc.
  signatureName?: string; // Name for the cursive signature
  cursiveQuote?: string; // Cursive quote displayed in the featured section
  isFeatured?: boolean;
}

export interface Subscriber {
  email: string;
  date: string;
}
