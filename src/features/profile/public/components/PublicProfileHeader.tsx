import React from 'react';
import {
  View,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { GradientOutlineButton, Text } from '@shared/components';
import { Theme } from 'types';
import { createThemedStyles, useTheme } from '@app/providers';
import {
  ChevronLeftIcon,
  CrownIcon,
  ThreeDotVerticalIcon,
} from '@assets/icons';
import { BlurView } from '@react-native-community/blur';

type Props = {
  title: string;
  backgroundImage: string;
  topInset?: number;
  onBack?: () => void;
  onSendInterest?: () => void;
  onCrownPress?: () => void;
  onMenuPress?: () => void;
  blurAmount?: 12;
  blurType?: 'light' | 'dark';
};

const PublicProfileHeader: React.FC<Props> = ({
  title,
  backgroundImage,
  topInset = 0,
  onBack,
  onSendInterest,
  onCrownPress,
  onMenuPress,
  blurAmount = 1,
  blurType = 'dark',
}) => {
  const styles = useThemeStyle();
  const { theme } = useTheme();
  return (
    <ImageBackground
      source={{ uri: backgroundImage }}
      style={[styles.imageBackground, { paddingTop: topInset }]}
      resizeMode="cover"
    >
      {Platform.OS === 'ios' ? (
        <BlurView
          style={[
            StyleSheet.absoluteFill,
            {
              height: topInset + 60,
            },
          ]}
          blurType={blurType}
          blurAmount={blurAmount}
          reducedTransparencyFallbackColor="rgba(0,0,0,0.1)"
        />
      ) : (
        <View
          style={{
            position: 'absolute',
            backgroundColor: 'rgba(0, 0, 0, .7)',
            width: theme.dimensions.screenWidth,
            height: topInset + 60,
          }}
        />
      )}

      <View style={styles.headerContainer}>
        <View style={styles.leftSection}>
          <TouchableOpacity onPress={onBack}>
            <ChevronLeftIcon />
          </TouchableOpacity>
          <Text variant="h3" weight="semibold" color="#fff">
            {title}
          </Text>
        </View>

        <View style={styles.rightSection}>
          <GradientOutlineButton
            title="Send Interest"
            onPress={onSendInterest}
            containerStyle={styles.interestButton}
          />
          <TouchableOpacity onPress={onCrownPress}>
            <CrownIcon />
          </TouchableOpacity>
          <TouchableOpacity onPress={onMenuPress}>
            <ThreeDotVerticalIcon />
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};

export default PublicProfileHeader;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    imageBackground: {
      width: theme.dimensions.screenWidth,
      height: theme.dimensions.screenHeight * 0.4,
      justifyContent: 'flex-start',
      padding: 16,
    },
    headerContainer: {
      height: 60,
      flexDirection: 'row',
      alignItems: 'center',
      overflow: 'hidden',
    },
    leftSection: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    rightSection: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: 10,
    },
    interestButton: {
      borderRadius: 10,
    },
  }),
);
