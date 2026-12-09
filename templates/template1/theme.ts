export const atelierColors = {
  softIvory: '#F6F4EF',
  warmWhite: '#FBFAF7',
  limestone: '#D8D1C5',
  travertine: '#C1B8A9',
  naturalTaupe: '#8B8478',
  deepCharcoal: '#20231F',
  forestShadow: '#38483D',
  mistSage: '#A8B2A4',
} as const;

export const atelierTheme = {
  primaryColor: atelierColors.deepCharcoal,
  secondaryColor: atelierColors.limestone,
  backgroundColor: atelierColors.softIvory,
  textColor: atelierColors.deepCharcoal,
  accentColor: atelierColors.forestShadow,
  fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
};
