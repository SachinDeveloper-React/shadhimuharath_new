import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';
import { getUserGalleryInfo } from '@services/logic';
import useSWR from 'swr';
import { BlurView } from '@react-native-community/blur';

type Props = {
  userId: string;
};

const GalleryInfo = (props: Props) => {
  const styles = useThemeStyle();
  const { data, error, isLoading, isValidating } = useSWR(
    ['userGalleryInfo', props.userId],
    () => getUserGalleryInfo(props.userId),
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
      <Text>GalleryInfo</Text>
    </View>
  );
};

export default GalleryInfo;

const styles = StyleSheet.create({});

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    infoCard: {
      backgroundColor: '#FFF1F2',
      padding: 16,
      marginVertical: 16,
      borderRadius: 16,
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
