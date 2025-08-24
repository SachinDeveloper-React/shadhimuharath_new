import React from 'react';
import {
  Text,
  Pressable,
  StyleSheet,
  StyleProp,
  ViewStyle,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';

type Props = {
  title: string;
  onPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
};

const GradientOutlineButton = ({ title, onPress, containerStyle }: Props) => {
  const styles = useThemeStyle();
  const { theme } = useTheme();
  return (
    <Pressable onPress={onPress} style={[styles.pressable, containerStyle]}>
      <View style={styles.transparentBackground}>
        <MaskedView
          maskElement={
            <Text
              style={[styles.buttonText, { backgroundColor: 'transparent' }]}
            >
              {title}
            </Text>
          }
        >
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.secondary]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          >
            <Text style={[styles.buttonText, { opacity: 0 }]}>{title}</Text>
          </LinearGradient>
        </MaskedView>
      </View>
    </Pressable>
  );
};

export default GradientOutlineButton;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    pressable: {
      borderRadius: theme.borderRadius.full,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    transparentBackground: {
      backgroundColor: 'transparent',
      borderRadius: theme.borderRadius.full,
      padding: theme.spacing.sm,
      alignItems: 'center',
      justifyContent: 'center',
    },
    buttonText: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.light,
      textAlign: 'center',
    },
  }),
);
