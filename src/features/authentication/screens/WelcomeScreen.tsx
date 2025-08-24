import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';
import { Button } from '@shared/components';
import { AuthStackParamList } from '@app/navigations/types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import Logo from '@assets/icons/logo2.svg';
type Props = {};

const WelcomeScreen = ({
  navigation,
  route,
}: NativeStackScreenProps<AuthStackParamList, 'Welcome'>) => {
  const styles = useThemeStyle();
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <ImageBackground
        source={require('@assets/image/wedding.png')}
        resizeMode="cover"
        style={styles.image}
      >
        <View style={[styles.bottomContent, { opacity: 0 }]}>
          <Logo />
        </View>
        <View>
          <Button title="Login" onPress={() => navigation.navigate('Login')} />
        </View>
        <View style={styles.bottomContent}>
          <Logo />
        </View>
      </ImageBackground>
    </View>
  );
};

export default WelcomeScreen;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    image: {
      flex: 1,
      justifyContent: 'space-between',
      paddingHorizontal: theme.spacing.md,
    },
    bottomContent: {
      alignItems: 'center',
      marginBottom: theme.spacing.xl,
    },
  }),
);
