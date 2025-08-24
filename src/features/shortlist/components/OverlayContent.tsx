import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';
import ShortlistedIcon from '@assets/icons/shortlistedIcon.svg';
type Props = {
  fullName: string;
  age: number;
  height: string;
  location: string;
};

const OverlayContent = ({ fullName, age, height, location }: Props) => {
  const styles = useThemeStyle();

  return (
    <View
      style={[
        styles.row,
        {
          justifyContent: 'space-between',
          padding: 12,
        },
      ]}
    >
      <View>
        <Text style={styles.name}>{fullName}</Text>

        <Text style={styles.details} numberOfLines={2}>
          {location}
        </Text>
      </View>
      <ShortlistedIcon onPress={() => Alert.alert('OK')} />
    </View>
  );
};

export default OverlayContent;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    name: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.background,
      textTransform: 'capitalize',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginTop: theme.spacing.xs,
    },
    details: {
      fontSize: theme.typography.fontSize.xs,
      fontWeight: theme.typography.fontWeight.regular,
      color: theme.colors.textInverse,
      textTransform: 'capitalize',
    },
  }),
);
