export type ThemeMode = 'light' | 'dark' | 'system';
export interface Colors {
  // Primary colors
  primary: string;
  primaryDark: string;
  primaryLight: string;

  // Secondary colors
  secondary: string;
  secondaryDark: string;
  secondaryLight: string;

  // Input colors
  textInput: string;

  // Background colors
  background: string;
  surface: string;
  card: string;

  // Text colors
  text: string;
  textPrimary: string;
  textSecondary: string;
  textProgressTiny: string;
  textAccordion: string;
  textDisabled: string;
  textInverse: string;

  // Status colors
  success: string;
  warning: string;
  error: string;
  info: string;

  // Border and divider colors
  primaryBorder: string;
  border: string;
  divider: string;

  // Button colors
  buttonPrimary: string;
  buttonSecondary: string;
  buttonDisabled: string;

  // Shadow colors
  shadow: string;
  shadowLight: string;

  // Overlay colors
  overlay: string;
  backdropModal: string;

  // Gradient
  gradientPrimaryCard: string;
  gradientSecondaryCard: string;
}

export interface Typography {
  // Font families
  fontFamily: string;
  fontFamilyBold: string;
  fontFamilyLight: string;

  // Font sizes
  fontSize: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
    xxxl: number;
  };

  // Font weights
  fontWeight: {
    light: '300';
    regular: '400';
    medium: '500';
    semibold: '600';
    bold: '700';
  };

  // Line heights
  lineHeight: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
}

export interface Spacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

export interface BorderRadius {
  none: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  full: number;
}

export interface Shadows {
  none: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  whiteToBlack: string[];
  greyTodarkgrey: string[];
}

export interface Theme {
  mode: 'light' | 'dark';
  colors: Colors;
  typography: Typography;
  spacing: Spacing;
  borderRadius: BorderRadius;
  shadows: Shadows;
  dimensions: {
    screenFontScale: number;
    screenHeight: number;
    screenScale: number;
    screenWidth: number;
  };
}
