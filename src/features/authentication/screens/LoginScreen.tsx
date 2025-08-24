import { Keyboard, StatusBar, View } from 'react-native';
import React, { useState } from 'react';
import {
  Header,
  KeyboardAvoidingView,
  ScreenBackground,
} from '@shared/components';
import Logo from '@assets/icons/logo3.svg';
import { LoginForm } from '../components';
import { useKeyboardOffsetHeightAndVisibility } from '@shared/hooks';
import { useAuthFlowStore } from '@app/stores/useAuthFlowStore';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '@app/navigations/types';
import { loginWithOtp } from '@services/logic';
import { toast } from '@utils/toast';

const LoginScreen = ({
  navigation,
  route,
}: NativeStackScreenProps<AuthStackParamList, 'Login'>) => {
  const { keyboardOffsetHeightDigit } = useKeyboardOffsetHeightAndVisibility();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const { setMobileNumber } = useAuthFlowStore();

  const onLogin = async () => {
    if (loading) return;

    setLoading(true);
    Keyboard.dismiss();

    try {
      const response = await loginWithOtp(input);

      if (response?.statusCode === 200 && !response?.error) {
        setMobileNumber(input);
        toast.success('OTP sent to your phone');
        navigation.navigate('Otp');
      } else {
        toast.error(response?.message || 'Login failed');
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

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
          <Header.Simple rightText="Login" />

          <Logo style={{ alignSelf: 'center' }} />
          <LoginForm
            value={input}
            onChangeText={setInput}
            onPress={onLogin}
            disabled={input.length !== 10 || loading}
          />
        </View>
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
};

export default LoginScreen;
