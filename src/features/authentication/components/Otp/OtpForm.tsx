import {
  Keyboard,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Button, Text } from '@shared/components';
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';
import ClockIcon from '@assets/icons/clock.svg';
import { navigate } from '@app/navigations';
import { loginWithOtpVerify, resendOtp } from '@services/logic';
import { toast } from '@utils/toast';
import { useAuthFlowStore } from '@app/stores/useAuthFlowStore';
import { useAuthStore } from '@app/stores';
type Props = {
  onVerify?: (otp: string) => void;
  phoneNumber?: string;
  otpLength?: number;
};

const OtpForm = ({
  onVerify,
  phoneNumber = '+91 8700707668',
  otpLength = 4,
}: Props) => {
  const RESEND_DURATION = 45;
  const { mobileNumber } = useAuthFlowStore();
  const [otp, setOtp] = useState<string[]>(Array(otpLength).fill(''));
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(RESEND_DURATION);
  const inputRefs = useRef(
    Array.from({ length: otpLength }, () => useRef<TextInput>(null)),
  ).current;

  const styles = useThemeStyle();
  const { theme } = useTheme();

  const handleOtpChange = useCallback(
    (value: string, index: number) => {
      const numericValue = value.replace(/[^0-9]/g, '');

      if (numericValue.length > 1) {
        const digits = numericValue.slice(0, otpLength).split('');
        const newOtp = [...otp];

        digits.forEach((digit, i) => {
          if (index + i < otpLength) {
            newOtp[index + i] = digit;
          }
        });

        setOtp(newOtp);

        const nextIndex = Math.min(index + digits.length, otpLength - 1);
        inputRefs[nextIndex]?.current?.focus();
      } else {
        const newOtp = [...otp];
        newOtp[index] = numericValue;
        setOtp(newOtp);

        if (numericValue && index < otpLength - 1) {
          inputRefs[index + 1]?.current?.focus();
        }
      }
    },
    [otp, otpLength, inputRefs],
  );

  const handleKeyPress = useCallback(
    (key: string, index: number) => {
      if (key === 'Backspace') {
        if (!otp[index] && index > 0) {
          inputRefs[index - 1]?.current?.focus();
        } else {
          const newOtp = [...otp];
          newOtp[index] = '';
          setOtp(newOtp);
        }
      }
    },
    [otp, inputRefs],
  );

  const handleVerify = useCallback(async () => {
    Keyboard.dismiss();
    const otpString = otp.join('');

    if (otpString.length !== otpLength) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await loginWithOtpVerify(mobileNumber, otp.join(''));

      if (response?.statusCode === 200 && !response?.error) {
        toast.success('You are now logged in successfully');

        if (response?.data?.data?.user?.isProfileComplete) {
          useAuthStore
            .getState()
            .login(response?.data?.data.token, response?.data?.data.user, true);
          return;
        }
        useAuthStore
          .getState()
          .login(response?.data?.data.token, response?.data?.data.user, false);
        return;
      } else {
        toast.error(response?.message || 'Login failed');
      }
    } catch (error) {
      console.error('OTP verification failed:', error);

      setOtp(Array(otpLength).fill(''));
      inputRefs[0]?.current?.focus();
    } finally {
      setIsLoading(false);
    }
  }, [otp, otpLength, onVerify, inputRefs]);

  const isOtpComplete = otp.every(digit => digit !== '');

  const handleResend = useCallback(async () => {
    try {
      const response = await resendOtp(mobileNumber);

      if (response?.statusCode === 200 && !response?.error) {
        toast.success(response.message || 'OTP sent to your phone');
        navigate('Auth', { screen: 'OtpVerification' });
      } else {
        toast.error(response?.message || 'Failed to resend OTP');
        console.log('OTP resend failed:', response);
        setTimer(RESEND_DURATION);
      }
    } catch (error: any) {
      toast.error(error?.message || 'Something went wrong');
      console.error('Unexpected error during OTP resend:', error);
      setTimer(RESEND_DURATION);
    }
  }, [mobileNumber]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) clearInterval(interval);
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
      }}
    >
      <View style={{ alignItems: 'center' }}>
        <Text variant="h1" weight="semibold" color={theme.colors.primaryDark}>
          Verify OTP
        </Text>

        <Text variant="h4" weight="light" color={theme.colors.primaryDark}>
          Enter the OTP sent to {phoneNumber}
        </Text>

        <View style={styles.container}>
          {inputRefs.map((ref, index) => (
            <TextInput
              key={index}
              ref={ref}
              style={[styles.input, otp[index] && styles.inputFilled]}
              value={otp[index]}
              keyboardType="number-pad"
              maxLength={1}
              textContentType="oneTimeCode"
              autoComplete="sms-otp"
              inputMode="numeric"
              returnKeyLabel={index === otpLength - 1 ? 'done' : 'next'}
              returnKeyType={index === otpLength - 1 ? 'done' : 'next'}
              selectTextOnFocus
              onChangeText={value => handleOtpChange(value, index)}
              onKeyPress={({ nativeEvent }) =>
                handleKeyPress(nativeEvent.key, index)
              }
              onSubmitEditing={() => {
                if (index === otpLength - 1 && isOtpComplete) {
                  handleVerify();
                } else if (index < otpLength - 1) {
                  inputRefs[index + 1]?.current?.focus();
                }
              }}
            />
          ))}
        </View>

        <View style={styles.resendContainer}>
          <Text variant="body" color="#A1A1A1">
            Didn't receive the code?
          </Text>
          <TouchableOpacity
            activeOpacity={0.5}
            disabled={timer >= 1}
            onPress={handleResend}
          >
            <Text
              variant="body"
              color={
                timer >= 1
                  ? theme.colors.textDisabled
                  : theme.colors.primaryDark
              }
              disabled={timer >= 1}
            >
              Resend OTP
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.resendContainer}>
          <ClockIcon />
          <Text size={10}>00:{timer < 10 ? `0${timer}` : timer}</Text>
        </View>
      </View>

      <Button
        title={isLoading ? 'Verifying...' : 'Verify OTP'}
        disabled={!isOtpComplete || isLoading}
        onPress={handleVerify}
      />
    </View>
  );
};

export default OtpForm;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
      justifyContent: 'center',
      marginVertical: theme.spacing.lg,
    },
    input: {
      width: 50,
      height: 50,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.borderRadius.md,
      textAlign: 'center',
      fontSize: theme.typography.fontSize.lg,
      color: theme.colors.text,
      backgroundColor: theme.colors.background,
    },
    inputFilled: {
      borderColor: theme.colors.primary || theme.colors.primary,
      backgroundColor:
        theme.colors.primary + '10' || theme.colors.primary + '10',
    },
    resendContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
  }),
);
