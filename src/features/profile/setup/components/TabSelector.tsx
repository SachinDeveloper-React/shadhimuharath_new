import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { FC } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';

type Props = {
  label: string;
  selected: string;
  onSelect: (val: string) => void;
  itemWidth: number;
};

const TabSelector: FC<Props> = ({ itemWidth, label, onSelect, selected }) => {
  const { theme } = useTheme();
  const styles = useThemeStyle();
  const isSelected = selected === label;
  return (
    <TouchableOpacity
      key={label}
      onPress={() => onSelect(label)}
      style={{ width: itemWidth, padding: 5 }}
    >
      {isSelected ? (
        <LinearGradient
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          colors={[theme.colors.secondary, theme.colors.primary]}
          style={[
            {
              ...Platform.select({
                ios: {
                  alignItems: 'center',
                  borderRadius: theme.borderRadius.sm + 2,
                },
                android: {
                  ...styles.selectedButton,
                },
              }),
            },
          ]}
        >
          <Text
            style={[
              styles.selectedText,
              {
                paddingVertical:
                  Platform.OS === 'android' ? 0 : theme.spacing.sm,
              },
            ]}
          >
            {label}
          </Text>
        </LinearGradient>
      ) : (
        <View style={styles.unselectedButton}>
          <Text style={styles.unselectedText}>{label}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default TabSelector;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    selectedButton: {
      paddingVertical: theme.spacing.sm,
      alignItems: 'center',
      borderRadius: theme.borderRadius.sm + 2,
    },
    unselectedButton: {
      paddingVertical: theme.spacing.sm,
      borderWidth: 0.5,
      borderColor: theme.colors.primary,
      alignItems: 'center',
      borderRadius: theme.borderRadius.sm + 2,
    },
    selectedText: {
      color: theme.colors.background,
      fontWeight: theme.typography.fontWeight.semibold,
    },
    unselectedText: {
      color: theme.colors.primary,
      fontWeight: theme.typography.fontWeight.semibold,
    },
  }),
);
