import { StatusBar, StyleSheet, View } from 'react-native';
import React from 'react';
import {
  Header,
  KeyboardAvoidingView,
  ScreenBackground,
} from '@shared/components';
import { useKeyboardOffsetHeightAndVisibility } from '@shared/hooks';
import { OtpForm } from '../components';

type Props = {};

const OtpScreen = (props: Props) => {
  const { keyboardOffsetHeightDigit } = useKeyboardOffsetHeightAndVisibility();
  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={{ zIndex: 99 }}
        keyboardVerticalOffset={keyboardOffsetHeightDigit}
      >
        <View
          style={{
            flex: 1,
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <Header.Simple rightText="OTP" />
          <OtpForm />
        </View>
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({});
