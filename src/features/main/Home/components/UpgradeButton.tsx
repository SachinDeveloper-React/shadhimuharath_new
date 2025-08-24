import { createThemedStyles, useTheme } from '@app/providers';
import React from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  TouchableOpacityProps,
} from 'react-native';
import { Theme } from 'types';

type UpgradeButtonProps = TouchableOpacityProps & {
  onPress?: () => void;
  title?: string;
};

const UpgradeButton: React.FC<UpgradeButtonProps> = ({
  onPress,
  title = 'Upgrade Plan',
  ...rest
}) => {
  const { theme } = useTheme();
  const styles = useThemeStyles();
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.button, { borderColor: theme.colors.primary }]}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityHint="Navigates to the plan upgrade screen"
      activeOpacity={0.8}
      {...rest}
    >
      <Text style={[styles.buttonText, { color: theme.colors.primary }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const useThemeStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    button: {
      backgroundColor: theme.colors.primaryLight,
      borderWidth: 1,
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      borderRadius: theme.spacing.md,
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: theme.spacing.sm,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
      elevation: 2,
    },
    buttonText: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.semibold,
    },
  }),
);

export default UpgradeButton;
