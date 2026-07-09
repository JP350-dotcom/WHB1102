import { Article } from './types';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'Presidential Proclamation on the Preservation of Digital Knowledge',
    category: 'Presidential Proclamation',
    content: `By the President of the United States of America\n\nOur nation is built upon a foundation of truth, science, and the open sharing of ideas. In this digital era, where information moves at the speed of light, it is more critical than ever to ensure that the factual history of our Republic and the repository of human knowledge remain open, verifiable, and secure.\n\nNow, Therefore, I, the President, by virtue of the authority vested in me by the Constitution and the laws of the United States, do hereby proclaim that the preservation of digital knowledge is a national priority. I call upon all researchers, educational institutions, tech innovators, and public officials to unite in setting new standards for the integrity, permanence, and accessibility of digitized historical accounts.\n\nOur shared memory is not written in shifting sands, but in the enduring monuments of truth we construct together. Let us ensure that future generations can look back at our epoch with clear eyes and full access to the record of our struggles and our triumphs.`,
    date: 'July 8, 2026',
    time: '10:00 AM EST',
    author: 'The President',
    signatureName: 'George Washington Bennett',
    cursiveQuote: 'Our stories define who we are as a nation, preserved forever in the light of truth.',
    isFeatured: true
  },
  {
    id: 'art-2',
    title: 'Press Briefing by Press Secretary on Domestic Policy Progress',
    category: 'Press Briefing',
    content: `THE BRIEFING ROOM\n\n1:15 P.M. EST\n\nMS. BENNETT: Good afternoon, everyone. Today I want to update you on the historic milestones reached under the President's National Infrastructure Initiative.\n\nAs of this morning, over 1.2 million American households have been newly connected to affordable high-speed broadband network infrastructure. This is not just about communication; it is about education, small business growth, and linking rural communities to the global marketplace.\n\nQ: Does the administration believe the current funding will suffice for completion by year-end?\n\nMS. BENNETT: Yes, we are working closely with state-level partners and are ahead of schedule. The President remains committed to ensuring that no American community is left offline.`,
    date: 'July 8, 2026',
    time: '1:15 PM EST',
    author: 'Press Secretary',
    signatureName: 'Eleanor Vance',
    cursiveQuote: 'Progress is measured by the opportunities we deliver directly to families.'
  },
  {
    id: 'art-3',
    title: 'Statement from the President on the National Infrastructure Report',
    category: 'Statement',
    content: `The comprehensive report released today by the Department of Commerce confirms what we have known from day one: investing in American builders pays massive dividends.\n\nOur country is currently undergoing its most significant infrastructure renaissance in seventy years. From rebuilding long-overlooked bridges to installing state-of-the-art clean energy grids, we are positioning our industries to lead the global economy into the next generation.\n\nI want to thank the union workers, the state governors, and the bipartisan coalition in Congress who made this progress possible. We will not slow down. We will keep building an America that is competitive, resilient, and fair for every worker.`,
    date: 'July 7, 2026',
    author: 'The President',
    signatureName: 'George Washington Bennett',
    cursiveQuote: 'We do not just rebuild; we build forward with courage and unity.'
  },
  {
    id: 'art-4',
    title: 'Remarks by Vice President at the Global Summit on Ethics in AI',
    category: 'Remarks',
    content: `THE RITZ-CARLTON HALL\n\nGENEVA, SWITZERLAND\n\nTHE VICE PRESIDENT: Thank you all for being here. We stand at a profound crossroads in human history. The development of artificial intelligence presents unprecedented possibilities for health, climate action, and productivity.\n\nYet, it also carries deep hazards for privacy, democratic discourse, and equality. Our administration is firm in its stance: technology must serve the values of human dignity and public interest.\n\nWe are proposing a global safety framework, anchored on transparency and human oversight, to ensure AI is shaped by our shared moral compass rather than purely commercial motives.`,
    date: 'July 6, 2026',
    time: '4:00 PM CET',
    author: 'The Vice President',
    signatureName: 'Kamala H. Vance',
    cursiveQuote: 'Technology must always reflect our highest aspirations, not our deepest flaws.'
  },
  {
    id: 'art-5',
    title: 'Executive Order: Modernizing Public Service Engagement through Unified Digital Portals',
    category: 'Executive Order',
    content: `By the authority vested in me as President by the Constitution and the laws of the United States of America, it is hereby ordered as follows:\n\nSection 1. Purpose. Modern digital interfaces are the public square of modern governance. Every citizen is entitled to an online experience with their government that is simple, secure, private, and fully accessible.\n\nSection 2. Policy. Agencies shall immediately inventory and assess all citizen-facing digital services, prioritizing user experiences, simplified layouts, fast loading times, and robust multi-factor security protocols.\n\nSection 3. Implementation. The Chief Information Officer of the United States shall coordinate a inter-agency task force to oversee the standardization of design elements, incorporating clean responsive grids and elegant visual accessibility.`,
    date: 'July 5, 2026',
    author: 'The President',
    signatureName: 'George Washington Bennett',
    cursiveQuote: 'Democracy thrives when government is transparent and easily accessible.'
  }
];
