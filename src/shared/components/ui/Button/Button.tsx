import {
  ActivityIndicator,
  Pressable,
  PressableProps,
  StyleSheet,
  Text,
  ViewStyle,
} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';

type Props = PressableProps & {
  title: string;
  linearButtonStyle?: ViewStyle;
  disabled?: boolean;
  loading?: boolean;
};

const Button = ({
  title,
  linearButtonStyle,
  disabled,
  loading,
  ...props
}: Props) => {
  const styles = useThemedStyles();
  return (
    <Pressable disabled={disabled} {...props}>
      <LinearGradient
        colors={disabled ? ['#BBBBBB', '#BBBBBB'] : ['#F05A8E', '#ED1C24']}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[styles.linearGradient, linearButtonStyle]}
      >
        {loading ? (
          <ActivityIndicator size="small" style={styles.buttonText} />
        ) : (
          <Text style={styles.buttonText}>{title}</Text>
        )}
      </LinearGradient>
    </Pressable>
  );
};

export default Button;

const useThemedStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    linearGradient: {
      borderRadius: theme.borderRadius.sm,
    },
    buttonText: {
      fontSize: 18,
      fontFamily: 'Gill Sans',
      textAlign: 'center',
      padding: theme.spacing.md,
      color: theme.colors.background,
      backgroundColor: 'transparent',
    },
  }),
);
