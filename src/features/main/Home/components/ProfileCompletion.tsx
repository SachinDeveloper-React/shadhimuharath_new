import { createThemedStyles } from '@app/providers';
import { Button, CircularProgressBar } from '@shared/components';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Theme } from 'types';

const ProfileCompletion: React.FC = () => {
  const styles = useThemeStyles();
  return (
    <View style={styles.container}>
      <View style={styles.contentRow}>
        <View style={styles.textContainer}>
          <Text style={styles.heading}>
            Complete Your Profile for More Responses
          </Text>
          <Text style={styles.subText}>
            The first thing that catches members’ attention is a captivating
            photo!
          </Text>
        </View>
        <CircularProgressBar progress={78} radius={30} strokeWidth={3} />
      </View>
      <Button title="Complete Profile" />
    </View>
  );
};

const useThemeStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.primaryLight,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.md,
      marginTop: theme.spacing.md,
    },
    contentRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: theme.spacing.md,
    },
    textContainer: {
      flex: 1,
      paddingRight: theme.spacing.md - 4,
    },
    heading: {
      fontSize: 16,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.primary,
      marginBottom: theme.spacing.xs,
    },
    subText: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.primary,
      fontWeight: theme.typography.fontWeight.light,
    },
  }),
);

export default ProfileCompletion;
