import { useTheme } from '@app/providers';
import React, { forwardRef, useState } from 'react';
import {
  TextInput,
  View,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { BaseComponentProps, InputSize, InputVariant, Theme } from 'types';

interface InputProps extends Omit<TextInputProps, 'style'>, BaseComponentProps {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: InputVariant;
  size?: InputSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  required?: boolean;
}

const Input = forwardRef<TextInput, InputProps>(
  (
    {
      label,
      error,
      helperText,
      variant = 'outline',
      size = 'md',
      leftIcon,
      rightIcon,
      containerStyle,
      inputStyle,
      labelStyle,
      required = false,
      testID,
      ...props
    },
    ref,
  ) => {
    const { theme } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    const styles = createInputStyles(theme);

    const getInputContainerStyle = (): ViewStyle[] => {
      const baseStyles = [styles.inputContainer, styles[size]];

      if (isFocused) baseStyles.push(styles.focused as any);
      if (error) baseStyles.push(styles.error as any);
      if (props.editable === false) baseStyles.push(styles.disabled as any);

      switch (variant) {
        case 'filled':
          baseStyles.push(styles.filled as any);
          break;
        case 'default':
          baseStyles.push(styles.default as any);
          break;
        default:
          baseStyles.push([
            styles.outline,
            {
              borderColor: isFocused
                ? theme.colors.primary
                : theme.colors.backdropModal,
            },
          ] as any);
      }

      return baseStyles;
    };

    const getInputStyle = (): TextStyle[] => {
      const baseStyles = [styles.input];
      if (inputStyle) baseStyles.push(inputStyle as any);
      return baseStyles;
    };

    const getLabelStyle = (): TextStyle[] => {
      const baseStyles = [{}];
      if (error) baseStyles.push(styles.labelError as any);
      if (labelStyle) baseStyles.push(labelStyle as any);
      return baseStyles;
    };

    return (
      <View style={[styles.container, containerStyle]}>
        {label && (
          <Text style={getLabelStyle()}>
            {label}
            {required && <Text style={styles.required}>*</Text>}
          </Text>
        )}

        <View style={getInputContainerStyle()}>
          {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

          <TextInput
            ref={ref}
            style={getInputStyle()}
            placeholderTextColor={theme.colors.textDisabled}
            onFocus={e => {
              setIsFocused(true);
              props.onFocus?.(e);
            }}
            onBlur={e => {
              setIsFocused(false);
              props.onBlur?.(e);
            }}
            testID={testID}
            {...props}
          />

          {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
        </View>

        {(error || helperText) && (
          <Text style={error ? styles.errorText : styles.helperText}>
            {error || helperText}
          </Text>
        )}
      </View>
    );
  },
);

const createInputStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      // marginBottom: theme.spacing.sm,
    },
    label: {
      // fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.medium,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    labelError: {
      color: theme.colors.error,
    } as TextStyle, // Add explicit type assertion
    required: {
      color: theme.colors.error,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderRadius: theme.borderRadius.md,
    },
    sm: {
      minHeight: 36,
      paddingHorizontal: theme.spacing.sm,
    },
    md: {
      minHeight: 44,
      paddingHorizontal: theme.spacing.md,
    },
    lg: {
      minHeight: 52,
      paddingHorizontal: theme.spacing.lg,
    },
    outline: {
      backgroundColor: theme.colors.background,
    },
    filled: {
      backgroundColor: theme.colors.surface,
      borderColor: 'transparent',
    },
    default: {
      backgroundColor: 'transparent',
      borderColor: theme.colors.primaryBorder,
      borderRadius: 8,
    },
    focused: {
      borderColor: theme.colors.primary,
      borderWidth: 1,
    },
    error: {
      borderColor: theme.colors.error,
    },
    disabled: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.divider,
    },
    input: {
      flex: 1,
      fontSize: theme.typography.fontSize.md,
      fontFamily: theme.typography.fontFamily,
      color: theme.colors.textInput,
      paddingVertical: theme.spacing.xs,
    },
    leftIcon: {
      marginRight: theme.spacing.xs,
    },
    rightIcon: {
      marginLeft: theme.spacing.xs,
    },
    errorText: {
      fontSize: theme.typography.fontSize.xs,
      color: theme.colors.error,
      marginTop: theme.spacing.xs,
    },
    helperText: {
      fontSize: theme.typography.fontSize.xs,
      color: theme.colors.textSecondary,
      marginTop: theme.spacing.xs,
    },
  });
export default Input;
