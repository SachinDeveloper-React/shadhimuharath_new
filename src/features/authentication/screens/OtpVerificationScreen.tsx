import { Animated, StatusBar, StyleSheet, View } from 'react-native';
import React, { useEffect, useRef } from 'react';
import { Button, ScreenBackground, Text } from '@shared/components';
import LottieView from 'lottie-react-native';
import { createThemedStyles, useTheme } from '@app/providers';
import AnimationIcon from '@assets/animations/completeRegistation.json';
import { Theme } from 'types';
import { navigate } from '@app/navigations';

type Props = {};

const OtpVerificationScreen = (props: Props) => {
  const { theme } = useTheme();
  const animatedTranslateYRef = useRef(new Animated.Value(50)).current;
  const animatedOpacityRef = useRef(new Animated.Value(0)).current;
  const styles = useThemeStyle();

  useEffect(() => {
    const timeout = setTimeout(() => {
      Animated.parallel([
        Animated.timing(animatedTranslateYRef, {
          toValue: 0,
          duration: 300,
          useNativeDriver: false,
        }),
        Animated.timing(animatedOpacityRef, {
          toValue: 1,
          duration: 300,
          useNativeDriver: false,
        }),
      ]).start();
    }, 500);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.contentContainer}>
          <View>
            <LottieView
              source={AnimationIcon}
              autoPlay
              loop
              style={[
                styles.lottie,
                {
                  width: theme.dimensions.screenWidth * 0.6,
                  height: theme.dimensions.screenHeight * 0.3,
                },
              ]}
            />
            <Animated.View
              style={[
                styles.animatedTextWrapper,
                {
                  opacity: animatedOpacityRef,
                  transform: [{ translateY: animatedTranslateYRef }],
                },
              ]}
            >
              <Text variant="h2" weight="bold" color={theme.colors.primaryDark}>
                Verification Successful
              </Text>
            </Animated.View>
          </View>
          <View />
        </View>
        <Button
          title="Create Profile"
          onPress={() =>
            navigate('SetupProfile', {
              screen: 'Step1',
            })
          }
        />
      </View>
    </ScreenBackground>
  );
};

export default OtpVerificationScreen;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: 'column',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      zIndex: 99,
    },
    contentContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'space-around',
    },
    lottie: {
      alignSelf: 'center',
    },
    animatedTextWrapper: {
      alignItems: 'center',
      marginTop: 12,
    },
  }),
);
