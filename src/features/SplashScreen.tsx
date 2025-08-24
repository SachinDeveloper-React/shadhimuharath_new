import { Image, StyleSheet, View } from 'react-native';
import React, { useEffect } from 'react';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';
import { navigate, resetAndNavigate } from '@app/navigations';
import { useAuthStore } from '@app/stores';

type Props = {};

const SplashScreen = (props: Props) => {
  const styles = useThemeStyle();
  const { isAuthenticated, profileComplete } = useAuthStore.getState();

  useEffect(() => {
    const tokenCheck = async () => {
      // await useAuthStore.getState().restoreSession();
      if (!isAuthenticated) {
        resetAndNavigate('Auth');
      } else if (!profileComplete) {
        resetAndNavigate('SetupProfile');
      } else {
        resetAndNavigate('Drawer');
      }
    };

    const timer = setTimeout(tokenCheck, 1000);
    return () => clearTimeout(timer);
  }, []);

  // useEffect(()=> {
  //     const timer = setTimeout(()=> {
  //       navigate()
  //     }, 1000); // Optionally add loading delay
  //     return () => clearTimeout(timer);
  // },[])

  return (
    <View style={styles.container}>
      <Image
        source={require('@assets/image/splash_screen_logo.png')}
        style={styles.logoImage}
      />
    </View>
  );
};

export default SplashScreen;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      justifyContent: 'center',
      alignItems: 'center',
    },
    logoImage: {
      width: theme.dimensions.screenWidth * 0.7,
      height: theme.dimensions.screenHeight * 0.7,
      resizeMode: 'contain',
    },
  }),
);
