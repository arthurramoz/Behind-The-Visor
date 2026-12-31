export const theme = {
  colors: {
    sky: '#8FC6EB',
    signal: '#FF5A26',
    navy: '#12203A',
    navyLight: '#6C7F9E',
    navyDeep: '#0A1428',

    primary: '#FA6A10',
    primaryLight: '#FB8840',
    primaryDark: '#D85400',
    secondary: '#4D5DBD',

    success: '#2DAC3E',
    warning: '#F59E0B',
    error: '#DE3737',
    info: '#3B82F6',

    background: '#FFFFFF',
    surface: '#FFFFFF',
    border: '#CECECE',
    input: '#6D6D6D',
    placeholder: '#9D9D9E',

    textPrimary: '#0B0B0C',
    textSecondary: '#6D6D6D',
    textMuted: '#A2A2A2',
    label: '#3C3C3D',
    title: '#3C3C3D',

    white: '#FFFFFF',
    black: '#000000',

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
  palettes: {
    sky: {
      sky: '#8FC6EB',
      signal: '#FF5A26',
      ink: '#FFFFFF',
      chosen: '#FF5A26',
      track: '#2F7FBF',
      trackInBlob: '#FFB899',
    },
    sunset: {
      sky: '#FFB27A',
      signal: '#0B6E78',
      ink: '#FFFFFF',
      chosen: '#FFB27A',
      track: '#DB6420',
      trackInBlob: '#5CC4C4',
    },
    runway: {
      sky: '#D3D8DC',
      signal: '#FFC21A',
      ink: '#12203A',
      chosen: '#FFC21A',
      track: '#6F7D8C',
      trackInBlob: '#BF7600',
    },
  },
  breakpoints: {
    phone: '640px',
    tablet: '960px',
    tall: '4/5',
    wide: '3/2',
    short: '480px',
  },
  fonts: {
    display: "var(--font-display), 'Arial Narrow', sans-serif",
    modern: 'var(--font-modern), system-ui, sans-serif',
  },
} as const;

export type Theme = typeof theme;
