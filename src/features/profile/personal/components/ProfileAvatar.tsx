import { createThemedStyles, useTheme } from '@app/providers';
import { CameraIcon, LikesIcon } from '@assets/icons';
import { ActionIcon } from '@features/profile/components';
import { GradientText } from '@shared/components';
import React, { FC } from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Theme } from 'types';

interface Props {
  imageUri: string;
  likesCount: number;
  onCameraPress: () => void;
}

const ProfileAvatar: FC<Props> = ({
  imageUri,
  likesCount = 0,
  onCameraPress,
}) => {
  const { theme } = useTheme();
  const styles = useThemeStyle();
  return (
    <View style={styles.container}>
      {/* Avatar with Camera Button */}
      <View style={styles.avatarWrapper}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={onCameraPress}
          style={styles.cameraButton}
        >
          <ActionIcon
            icon={<CameraIcon />}
            size={30}
            gradientColors={[theme.colors.primary, theme.colors.secondary]}
          />
        </TouchableOpacity>
        <Image source={{ uri: imageUri }} style={styles.image} />
      </View>

      {/* Likes Info */}
      <View style={styles.likesContainer}>
        <LikesIcon />
        <GradientText
          text="Likes"
          colors={[theme.colors.primary, theme.colors.secondary]}
          textStyle={{ fontWeight: '400' }}
        />
        <GradientText
          text={String(likesCount)}
          colors={[theme.colors.primary, theme.colors.secondary]}
          textStyle={styles.likesCount}
        />
      </View>
    </View>
  );
};

export default ProfileAvatar;
const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      alignSelf: 'center',
      alignItems: 'center',
    },
    avatarWrapper: {
      position: 'relative',
      width: theme.spacing.lg * 4,
      height: theme.spacing.lg * 4,
      borderRadius: theme.borderRadius.full,
    },
    cameraButton: {
      position: 'absolute',
      zIndex: 9999,
      bottom: 0,
      right: 0,
    },
    image: {
      width: '100%',
      height: '100%',
      borderRadius: theme.borderRadius.full,
    },
    likesContainer: {
      backgroundColor: '#E2979933',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: theme.spacing.xs,
      gap: theme.spacing.xs,
      marginVertical: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
    },
    likesCount: {
      fontWeight: '600',
      fontSize: 16,
      marginLeft: theme.spacing.xs,
    },
  }),
);
