import { borderRadius } from './borderRadius';
import { darkColorTheme, lightColorTheme } from './colors';
import { shadows } from './shadows';
import { spacing } from './spacing';
import { typography } from './typography';
import { fontScale, height, scale, width } from './dimensions';
import { Theme } from 'types';

export const darkTheme: Theme = {
  mode: 'dark',
  colors: darkColorTheme,
  typography: typography,
  spacing: spacing,
  borderRadius: borderRadius,
  shadows: shadows,
  dimensions: {
    screenFontScale: fontScale,
    screenHeight: height,
    screenScale: scale,
    screenWidth: width,
  },
};
export const lightTheme: Theme = {
  mode: 'light',
  colors: lightColorTheme,
  typography: typography,
  spacing: spacing,
  borderRadius: borderRadius,
  shadows: shadows,
  dimensions: {
    screenFontScale: fontScale,
    screenHeight: height,
    screenScale: scale,
    screenWidth: width,
  },
};
