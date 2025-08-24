// BackgroundWrapper.tsx
import { useThemeColors } from '@app/providers';
import React from 'react';
import {
  Dimensions,
  Image,
  ImageBackground,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
  children: React.ReactNode;
  allow?: boolean;
}

const ScreenBackground = ({ children, allow = true }: Props) => {
  if (Platform.OS === 'ios' && allow) {
    return (
      <SafeAreaView
        style={{ flex: 1, position: 'relative', backgroundColor: '#fff' }}
      >
        <View style={styles.content}>{children}</View>
        <Image
          source={require('@assets/image/background.png')}
          style={styles.bottomImage}
          resizeMode="contain"
        />
      </SafeAreaView>
    );
  }
  return (
    <View
      style={{
        flex: 1,
        position: 'relative',
        backgroundColor: '#fff',
        paddingTop: allow ? StatusBar.currentHeight : 0,
        paddingBottom:
          Platform.OS === 'ios'
            ? useSafeAreaInsets().bottom
            : StatusBar.currentHeight,
      }}
    >
      <View style={styles.content}>{children}</View>
      <Image
        source={require('@assets/image/background.png')}
        style={styles.bottomImage}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#fff',
    resizeMode: 'contain',
  },
  content: {
    flex: 1,
    zIndex: 99,
  },
  bottomImage: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});

export default ScreenBackground;
