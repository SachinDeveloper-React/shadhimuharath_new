import { useTheme } from '@app/providers';
import React from 'react';
import {
  Text as RNText,
  TextProps as RNTextProps,
  StyleSheet,
  TextStyle,
} from 'react-native';
import { BaseComponentProps, TextVariant, TextWeight, Theme } from 'types';

interface TextProps extends RNTextProps, BaseComponentProps {
  variant?: TextVariant;
  weight?: TextWeight;
  color?: keyof Theme['colors'] | string;
  align?: 'left' | 'center' | 'right' | 'justify';
  size?: number;
  children: React.ReactNode;
}

const Text: React.FC<TextProps> = ({
  children,
  variant = 'body',
  weight = 'regular',
  color = 'text',
  align = 'left',
  size,
  style,
  testID,
  ...props
}) => {
  const { theme } = useTheme();
  const styles = createTextStyles(theme);

  const getTextStyle = (): TextStyle[] => {
    const baseStyles = [styles.base, styles[variant], styles[weight]] as any;

    const colorValue =
      color in theme.colors
        ? theme.colors[color as keyof Theme['colors']]
        : color;
    baseStyles.push({ color: colorValue, textAlign: align });

    if (size) baseStyles.push({ fontSize: size });
    if (style) baseStyles.push(style);

    return baseStyles;
  };

  return (
    <RNText style={getTextStyle()} testID={testID} {...props}>
      {children}
    </RNText>
  );
};

const createTextStyles = (theme: Theme) =>
  StyleSheet.create({
    base: {
      fontFamily: theme.typography.fontFamily,
      color: theme.colors.text,
    },
    // Variants
    h1: {
      fontSize: theme.typography.fontSize.xxxl,
      lineHeight:
        theme.typography.lineHeight.xl + theme.typography.lineHeight.xs,
      fontWeight: theme.typography.fontWeight.bold,
    },
    h2: {
      fontSize: theme.typography.fontSize.xxl,
      lineHeight: theme.typography.lineHeight.xl,
      fontWeight: theme.typography.fontWeight.bold,
    },
    h3: {
      fontSize: theme.typography.fontSize.xl,
      lineHeight: theme.typography.lineHeight.lg,
      fontWeight: theme.typography.fontWeight.semibold,
    },
    h4: {
      fontSize: theme.typography.fontSize.lg,
      lineHeight: theme.typography.lineHeight.md,
      fontWeight: theme.typography.fontWeight.semibold,
    },
    body: {
      fontSize: theme.typography.fontSize.md,
      lineHeight: theme.typography.lineHeight.md,
    },
    caption: {
      fontSize: theme.typography.fontSize.sm,
      lineHeight: theme.typography.lineHeight.sm,
    },
    overline: {
      fontSize: theme.typography.fontSize.xs,
      lineHeight: theme.typography.lineHeight.xs,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    // Weights
    light: {
      fontWeight: theme.typography.fontWeight.light,
    },
    regular: {
      fontWeight: theme.typography.fontWeight.regular,
    },
    medium: {
      fontWeight: theme.typography.fontWeight.medium,
    },
    semibold: {
      fontWeight: theme.typography.fontWeight.semibold,
    },
    bold: {
      fontWeight: theme.typography.fontWeight.bold,
    },
  });

export default Text;
