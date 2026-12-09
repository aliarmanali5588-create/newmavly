export const formaflowColors = {
  obsidian: '#101114',
  graphite: '#17191F',
  charcoal: '#20232A',
  slate: '#262A32',
  violet: '#9A8CFF',
  teal: '#76D9C7',
  lightViolet: '#C4BAFF',
  softWhite: '#F5F5F3',
  coolGray: '#A2A5AE',
  border: 'rgba(255, 255, 255, 0.10)',
} as const;

export const formaflowTheme = {
  primaryColor: formaflowColors.violet,
  secondaryColor: formaflowColors.teal,
  backgroundColor: formaflowColors.obsidian,
  textColor: formaflowColors.softWhite,
  accentColor: formaflowColors.lightViolet,
  fontFamily: "'Manrope', 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
};
