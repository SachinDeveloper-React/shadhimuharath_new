import { createThemedStyles, useTheme } from '@app/providers';
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { Theme } from 'types';

type Props = {
  selected: boolean;
  onPress: () => void;
};

const CommunityNote = ({ selected, onPress }: Props) => {
  const styles = useThemedStyles();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={styles.container}
    >
      <View
        style={[
          styles.iconBox,
          selected && styles.iconBoxSelected,
          {
            marginTop: 4,
          },
        ]}
      >
        {selected && (
          <Icon
            name="check"
            size={10}
            color={useTheme().theme.colors.background}
          />
        )}
      </View>
      <Text style={styles.text}>
        Not particular about my partner's community (caste no bar)
      </Text>
    </TouchableOpacity>
  );
};

export default CommunityNote;

const useThemedStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      //   alignItems: 'baseline',
      gap: theme.spacing.sm,
    },
    iconBox: {
      width: 16,
      height: 16,
      borderRadius: 4,
      borderWidth: 1,
      borderColor: theme.colors.border,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.background,
    },
    iconBoxSelected: {
      width: 16,
      height: 16,
      borderRadius: 4,
      borderWidth: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    text: {
      flex: 1,
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.primaryDark,
    },
  }),
);
