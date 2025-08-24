import { createThemedStyles, useTheme } from '@app/providers';
import { LocationIcon } from '@assets/icons';
import React from 'react';
import { StyleSheet, Text, View, Image, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Theme } from 'types';

interface CardItemProps {
  userId: string;
  fullName: string;
  age: number;
  profileImage: string;
  location: string;
  height: string;
}

const BaseProfileCard: React.FC<CardItemProps> = ({
  fullName,
  age,
  height,
  location,
  profileImage,
  userId,
}) => {
  const { theme } = useTheme();
  const styles = useThemeStyle();

  return (
    <View accessibilityHint="card">
      <LinearGradient
        colors={[
          theme.colors.gradientPrimaryCard,
          theme.colors.gradientSecondaryCard,
        ]}
        style={[styles.gradientContainer]}
      >
        <Image
          source={{ uri: profileImage }}
          style={styles.cardImage}
          resizeMode="cover"
        />
        <OverlayContent
          {...{ fullName, age, height, location, profileImage, userId }}
        />
      </LinearGradient>
    </View>
  );
};

const OverlayContent = ({
  fullName,
  age,
  height,
  location,
  profileImage,
  userId,
}: Omit<CardItemProps, 'image'>) => {
  const { theme } = useTheme();
  const styles = useThemeStyle();

  return (
    <View style={styles.overlayContainer}>
      <View style={styles.rowSpaceBetween}>
        <Text style={styles.name}>{fullName}</Text>
        <View style={styles.row}>
          <Text style={styles.details}>{age} yr,</Text>
          <Text style={styles.details}>{height}</Text>
        </View>
      </View>
      <View style={styles.row}>
        <LocationIcon />
        <Text style={styles.detailsLocation} numberOfLines={1}>
          {location}
        </Text>
      </View>
    </View>
  );
};

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    gradientContainer: {
      borderRadius: 16,
      padding: Platform.OS === 'android' ? 16 : 0,
    },
    cardImage: {
      width: theme.dimensions.screenWidth * 0.6,
      aspectRatio: 1 / 1.2,
      borderRadius: 16,
      alignSelf: 'center',
      overflow: 'hidden',
      padding: 16,
    },
    overlayContainer: {
      paddingHorizontal: Platform.OS === 'ios' ? 16 : 0,
      paddingBottom: Platform.OS === 'ios' ? 16 : 0,
      paddingVertical: Platform.OS === 'ios' ? 0 : 16,
      width: theme.dimensions.screenWidth * 0.6,
    },
    name: {
      fontSize: 12,
      fontWeight: '700',
      color: theme.colors.primary,
      textTransform: 'capitalize',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      marginTop: 4,
    },
    rowSpaceBetween: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 4,
    },
    details: {
      fontSize: 10,
      fontWeight: '400',
      color: theme.colors.textPrimary,
      textTransform: 'capitalize',
    },
    detailsLocation: {
      flex: 1,
      fontSize: 10,
      fontWeight: '400',
      color: theme.colors.textSecondary,
      textTransform: 'capitalize',
    },
  }),
);

export default BaseProfileCard;
