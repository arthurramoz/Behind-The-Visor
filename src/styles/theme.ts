export const theme = {
  colors: {
    // Identidade Behind the Visor
    sky: '#8FC6EB', // fundo do piloto
    signal: '#FF5A26', // laranja de aviação, fundo do capacete
    navy: '#12203A', // azul do uniforme, para textos e logo
    navyLight: '#6C7F9E', // contornos sobre o azul do uniforme

    // Brand / Cores Principais (Genéricas e Customizáveis)
    primary: '#FA6A10',
    primaryLight: '#FB8840',
    primaryDark: '#D85400',
    secondary: '#4D5DBD',

    // Feedback & Status
    success: '#2DAC3E',
    warning: '#F59E0B',
    error: '#DE3737',
    info: '#3B82F6',

    // Layout & Superfícies
    background: '#FFFFFF',
    surface: '#FFFFFF',
    border: '#CECECE',
    input: '#6D6D6D',
    placeholder: '#9D9D9E',

    // Tipografia Semântica
    textPrimary: '#0B0B0C',
    textSecondary: '#6D6D6D',
    textMuted: '#A2A2A2',
    label: '#3C3C3D',
    title: '#3C3C3D',

    // Cores Puramente Neutras
    white: '#FFFFFF',
    black: '#000000',

    // Aliases para compatibilidade retroativa com código existente
    orange: '#FA6A10',
    orange2: '#FB8840',
    orange3: '#FCA670',
    orange4: '#FEE1CF',
    blue: '#4D5DBD',
    text1: '#6D6D6D',
    text2: '#A2A2A2',
    paginationtext: '#9D9D9E',
    modal1: '#747373',
    modal2: '#A2A2A2',
    textblack: '#0B0B0C',
    inputSearch: '#747373',
    placeholderSearch: '#A2A2A2',
  },
  /** sky: atrás do piloto. signal: dentro da mancha. ink: nome dentro da mancha. */
  palettes: {
    sky: { sky: '#8FC6EB', signal: '#FF5A26', ink: '#FFFFFF' },
    sunset: { sky: '#FFB27A', signal: '#0B6E78', ink: '#FFFFFF' },
    runway: { sky: '#D3D8DC', signal: '#FFC21A', ink: '#12203A' },
  },
  breakpoints: {
    phone: '640px',
  },
  fonts: {
    display: "var(--font-display), 'Arial Narrow', sans-serif",
  },
} as const;

export type Theme = typeof theme;
