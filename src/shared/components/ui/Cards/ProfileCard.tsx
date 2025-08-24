import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  ImageSourcePropType,
} from 'react-native';
import { CircularProgressBar } from '@shared/components';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';

type ProfileCardProps = {
  pregressActive?: boolean;
  percentage?: number;
  source?: ImageSourcePropType;

  profileUri: string;
  profileName: string;
  profileAddress: string;
};

const ProfileCard: React.FC<ProfileCardProps> = ({
  pregressActive = true,
  percentage = 78,
  source = require('@assets/image/profilebg.png'),
  profileAddress,
  profileName,
  profileUri,
}) => {
  const styles = useThemeStyles();

  return (
    <ImageBackground
      source={source}
      style={styles.card}
      resizeMode="cover"
      imageStyle={styles.cardImage}
    >
      {pregressActive && (
        <View style={styles.progressContainer}>
          <CircularProgressBar
            progress={percentage}
            radius={15}
            strokeWidth={2}
            color="#8B2729"
            textStyle={styles.progressText}
          />
        </View>
      )}

      <View style={styles.content}>
        <Image source={{ uri: profileUri }} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{profileName}</Text>
          <Text style={styles.address}>{profileAddress}</Text>
        </View>
      </View>
    </ImageBackground>
  );
};

const useThemeStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    card: {
      height: 129,
      borderRadius: theme.spacing.lg,
      overflow: 'hidden',
      padding: theme.spacing.md,
      justifyContent: 'center',
      marginVertical: theme.spacing.sm,
      backgroundColor: theme.colors.primary, // optional if background is needed
    },
    cardImage: {
      borderRadius: theme.spacing.lg,
    },
    progressContainer: {
      position: 'absolute',
      top: 0,
      right: theme.spacing.lg,
      backgroundColor: theme.colors.background,
      borderBottomLeftRadius: theme.spacing.lg,
      borderBottomRightRadius: theme.spacing.lg,
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.xs,
    },
    progressText: {
      color: theme.colors.primaryDark,
      fontSize: theme.typography.fontSize.xs, // 6 is closest to xs (10), adjust if needed
      fontFamily: theme.typography.fontFamily,
      fontWeight: theme.typography.fontWeight.medium,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    avatar: {
      height: 70,
      width: 70,
      borderRadius: 35,
      borderWidth: 3,
      borderColor: theme.colors.background,
      marginRight: theme.spacing.md,
    },
    name: {
      fontSize: theme.typography.fontSize.xl, // 18
      fontWeight: theme.typography.fontWeight.bold,
      fontFamily: theme.typography.fontFamilyBold,
      color: theme.colors.background,
    },
    address: {
      fontSize: theme.typography.fontSize.md, // 14
      fontWeight: theme.typography.fontWeight.regular,
      fontFamily: theme.typography.fontFamily,
      color: theme.colors.background,
      marginTop: theme.spacing.xs,
    },
  }),
);

export default ProfileCard;
