import { createThemedStyles } from '@app/providers';
import { LocationIcon } from '@assets/icons';
import { GlassCard } from '@shared/components/layouts';
import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';

import { Theme } from 'types';

interface CardItemProps {
  userId: string;
  fullName: string;
  age: number;
  profileImage: string;
  location: string;
  height: string;
  onPress?: () => void;
}

const ProfileHighlightCard: React.FC<CardItemProps> = ({
  userId,
  fullName,
  age,
  height,
  location,
  profileImage,
  onPress,
}) => {
  const styles = useThemeStyle();
  return (
    <TouchableOpacity
      accessibilityHint="card"
      onPress={onPress}
      activeOpacity={0.8}
      style={{ flex: 1 }}
    >
      <ImageBackground
        source={{ uri: profileImage }}
        style={styles.card}
        imageStyle={styles.image}
      >
        <View style={styles.overlayWrapper}>
          <GlassCard>
            <OverlayContent
              {...{ userId, fullName, age, height, location, profileImage }}
            />
          </GlassCard>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const OverlayContent = ({
  fullName,
  age,
  height,
  location,
}: Omit<CardItemProps, 'profileImage'>) => {
  const styles = useThemeStyle();
  return (
    <View style={{ padding: 16 }}>
      <Text style={styles.name}>{fullName}</Text>
      <View style={styles.row}>
        <Text style={styles.details}>{age} yr,</Text>
        <Text style={styles.details}>{height}</Text>
      </View>
      <View style={styles.row}>
        <LocationIcon />
        <Text style={styles.details} numberOfLines={2}>
          {location}
        </Text>
      </View>
    </View>
  );
};

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    card: {
      width: theme?.dimensions?.screenWidth - 32,
      aspectRatio: 2 / 3,
      borderRadius: theme.borderRadius.xl,
      overflow: 'hidden',
    },
    image: {
      borderRadius: theme.borderRadius.xl,
    },
    overlayWrapper: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    blurContainer: {
      //   borderTopLeftRadius: 16,
      //   borderTopRightRadius: 16,
    },
    name: {
      fontSize: theme.typography.fontSize.xxl,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.background,
      textTransform: 'capitalize',
    },
    row: {
      width: theme?.dimensions?.screenWidth - (48 + 16 + 12),
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginTop: theme.spacing.xs,
    },
    details: {
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.regular,
      color: theme.colors.textInverse,
      textTransform: 'capitalize',
    },
  }),
);

export default ProfileHighlightCard;
