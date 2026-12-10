/**
 * Publication themes used by the voting concept cards.
 * Colors and brand signatures follow the Hearst+ Tokens & brands pilot;
 * component geometry and result states remain shared across publications.
 */
export const pollBrandTokens = {
  motortrend: {
    primary: '#E90C17',
    selectedSurface: '#FDF0F1',
    logo: 'motortrend',
    headlineFont: 'var(--font-heading)',
    bodyFont: 'var(--font-body)',
  },
  elle: {
    primary: '#000000',
    selectedSurface: '#F0EDE6',
    secondarySurface: '#F5F5F4',
    logo: 'elle',
    headlineFont: '"Modern MT Pro", Arial, Helvetica, sans-serif',
    bodyFont: '"Neue Haas Unica Pro", Arial, Helvetica, sans-serif',
    buttonRadius: '0px',
    buttonTracking: '0.4px',
    buttonWeight: 400,
  },
  delish: {
    primary: '#004685',
    secondary: '#FFC035',
    accent: '#FF553E',
    palette: ['#ADCF21', '#66CECF', '#C6E9F0', '#EBF7FC', '#278090'],
    selectedSurface: '#EBF7FC',
    logo: 'delish',
    headlineFont: '"TT Commons Pro", Arial, Helvetica, sans-serif',
    bodyFont: '"TT Commons Pro", Arial, Helvetica, sans-serif',
    buttonRadius: '0px',
    buttonTracking: '0.4px',
    buttonWeight: 600,
  },
} as const;
