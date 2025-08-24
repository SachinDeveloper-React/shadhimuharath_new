import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { GlassCard } from '@shared/components';
import OverlayContent from './OverlayContent';
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';

type Profile = {
  userId: string;
  fullName: string;
  profileImage: string;
  location: string;
  age: number;
  height: string;
};

const ShortListProfileCard = ({ profile }: { profile: Profile }) => {
  const styles = useThemeStyle();
  const { theme } = useTheme();
  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.cardWrapper}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.gradientBorder}
      >
        <ImageBackground
          source={{ uri: profile.profileImage }}
          style={styles.card}
          imageStyle={styles.image}
        >
          <View style={styles.overlayWrapper}>
            <GlassCard>
              <OverlayContent
                fullName={profile.fullName}
                age={profile.age}
                height={profile.height}
                location={profile.location}
              />
            </GlassCard>
          </View>
        </ImageBackground>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default ShortListProfileCard;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    cardWrapper: {
      flex: 1,
      marginHorizontal: 8,
    },
    gradientBorder: {
      padding: 1,
      borderRadius: theme.borderRadius.xl,
    },
    card: {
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
  }),
);
