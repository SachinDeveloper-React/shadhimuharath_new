import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import useSWR from 'swr';
import { getUserProfessionalInfoById } from '@services/logic';
import { createThemedStyles } from '@app/providers';
import { BlurView } from '@react-native-community/blur';
import { Theme } from 'types';

type Props = {
  userId: string;
};

const ProfessionalInfo = (props: Props) => {
  const styles = useThemeStyle();
  const { data, error, isLoading, isValidating } = useSWR(
    ['userProfessionalInfo', props.userId],
    () => getUserProfessionalInfoById(props.userId),
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="small" color="#70302B" />
      </View>
    );
  }

  if (data?.statusCode === 403) {
    return (
      <View style={styles.infoCard}>
        <BlurView
          style={StyleSheet.absoluteFill}
          blurType="light"
          blurAmount={8}
          reducedTransparencyFallbackColor={'#000'}
        />
        <Text style={styles.error403}>
          Access Restricted — Upgrade Membership
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Failed to load personal information.</Text>
      </View>
    );
  }

  return (
    <View>
      <Text>ProfessionalInfo</Text>
    </View>
  );
};

export default ProfessionalInfo;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    infoCard: {
      backgroundColor: '#FFF1F2',
      padding: 16,
      marginVertical: 16,
      borderRadius: 16,
    },
    row: {
      flexDirection: 'row',
      marginVertical: 6,
      alignItems: 'center',
    },
    rowLeft: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    separator: {
      marginHorizontal: 10,
      color: '#70302B',
      fontWeight: '400',
      fontSize: 16,
    },
    label: {
      color: '#70302B',
      fontWeight: '400',
      fontSize: 16,
    },
    value: {
      flex: 1,
      color: '#C1645C',
      fontSize: 16,
      fontWeight: '400',
    },
    center: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 20,
    },
    error: {
      color: theme.colors.error,
      fontSize: theme.typography.fontSize.sm,
    },
    error403: {
      textAlign: 'center',
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.warning,
      fontWeight: theme.typography.fontWeight.medium,
      padding: theme.spacing.md,
    },
  }),
);
