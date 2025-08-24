import { StatusBar, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import {
  Header,
  KeyboardAvoidingView,
  ScreenBackground,
} from '@shared/components';
import { useKeyboardOffsetHeightAndVisibility } from '@shared/hooks';
import { VerifyEmailOtpForm } from '../../components';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@app/navigations/types';

type Props = {};

const EmailOtpVerificationScreen = ({
  route,
}: NativeStackScreenProps<
  RootStackParamList,
  'EmailOtpVerificationScreen'
>) => {
  const { email } = route.params;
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
          <Header.Navigation title="Verify Otp" rightComponent={<></>} />
          <VerifyEmailOtpForm email={email} />
        </View>
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
};

export default EmailOtpVerificationScreen;

const styles = StyleSheet.create({});
