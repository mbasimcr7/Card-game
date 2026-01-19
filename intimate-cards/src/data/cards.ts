export interface Card {
  id: number;
  text: string;
}

export const DECK: Card[] = [
  { id: 1, text: "What's something you've never told anyone here?" },
  { id: 2, text: "Both: Share your most embarrassing moment from the past year" },
  { id: 3, text: "What do you think is my biggest fear?" },
  { id: 4, text: "Both: What's a secret talent you have?" },
  { id: 5, text: "If you could change one thing about me, what would it be?" },
  { id: 6, text: "What's the worst lie you've ever told?" },
  { id: 7, text: "Both: What's your biggest regret?" },
  { id: 8, text: "What's something about me that surprised you?" },
  { id: 9, text: "Both: Share a time you felt truly proud of yourself" },
  { id: 10, text: "What do you think I'm most insecure about?" },
  { id: 11, text: "If you could read my mind right now, what do you think you'd find?" },
  { id: 12, text: "Both: What's a dream you've given up on?" },
  { id: 13, text: "What's the most spontaneous thing you've ever done?" },
  { id: 14, text: "Both: Describe your perfect day in detail" },
  { id: 15, text: "What's something I do that makes you feel loved or valued?" },
  { id: 16, text: "What's a risk you wish you had taken?" },
  { id: 17, text: "Both: What's your biggest fear about the future?" },
  { id: 18, text: "When did you feel most vulnerable around me?" },
  { id: 19, text: "Both: What's something you're avoiding right now?" },
  { id: 20, text: "What's something you wish I knew about you without having to say it?" },
  { id: 21, text: "What's the hardest thing you've ever had to forgive?" },
  { id: 22, text: "Both: What's your biggest insecurity?" },
  { id: 23, text: "What's one thing you'd tell your younger self?" },
  { id: 24, text: "Both: What do you need more of in your life right now?" }
];

export type CardType = 'both' | 'other';

export const getCardType = (text: string): CardType => {
  return text.startsWith('Both:') ? 'both' : 'other';
};

export const getCardDisplayText = (text: string): string => {
  return text.startsWith('Both:') ? text.slice(6).trim() : text;
};
