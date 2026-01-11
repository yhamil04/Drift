export const WIND_DOWN_PROMPTS = [
  {
    id: 'still-on-mind',
    title: 'Anything still on your mind?',
    subtitle: 'Capture it so you can let it go',
    placeholder: 'Type anything...',
  },
  {
    id: 'tomorrow',
    title: "What's one thing you're thinking about for tomorrow?",
    subtitle: 'Get it out of your head',
    placeholder: 'Something for tomorrow...',
  },
  {
    id: 'last-ideas',
    title: 'Any last ideas to capture?',
    subtitle: 'Final chance before bed',
    placeholder: 'Any lingering thoughts...',
  },
] as const;

export const WIND_DOWN_COMPLETION_MESSAGES = [
  'Mind clear, ready to rest.',
  "You've offloaded your thoughts.",
  'Everything captured. Time to unwind.',
  'Your mind is free. Sleep well.',
] as const;
