import { Keyboard, StatusBar, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import {
  Button,
  CircularProgressBar,
  Header,
  Input,
  KeyboardAvoidingView,
  ScreenBackground,
  Text,
} from '@shared/components';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';
import { useProfileStore } from '@app/stores';
import { toast } from '@utils/toast';
import { navigate } from '@app/navigations';

const Step4 = () => {
  const styles = useThemedStyles();
  const { profile, updateProfile, validateFields } = useProfileStore();
  const handleNext = () => {
    Keyboard?.dismiss();
    const { isValid, errors } = validateFields(['emailId']);

    if (!isValid) {
      console.log('Validation errors:', errors);
      toast.show(errors?.emailId || '');
      return;
    }

    navigate('SetupProfile', {
      screen: 'Step5',
    });
  };
  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <Header.Simple
        rightComponent={
          <CircularProgressBar progress={40} radius={25} strokeWidth={5} />
        }
      />

      <KeyboardAvoidingView scrollEnable={true}>
        <View style={styles.contentWrapper}>
          <View style={styles.formSection}>
            <Text
              variant="h4"
              weight="medium"
              accessible
              accessibilityRole="text"
              accessibilityLabel="header label"
            >
              {`Provide Email ID To Secure\nYour Profile`}
            </Text>
            <View style={styles.fieldGroup}>
              <Text variant="h2" color="#620B00" weight="medium">
                Email ID
              </Text>
              <Input
                placeholder="Email"
                inputMode="email"
                keyboardAppearance="default"
                keyboardType="email-address"
                returnKeyType="next"
                returnKeyLabel="next"
                onSubmitEditing={handleNext}
                value={profile?.emailId}
                onChangeText={text => updateProfile({ emailId: text })}
              />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
      <View style={styles.footer}>
        <Button title="Continue" onPress={handleNext} />
      </View>
    </ScreenBackground>
  );
};

export default Step4;

const useThemedStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    scrollContainer: {
      flexGrow: 1,
    },
    contentWrapper: {
      flex: 1,
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: 16,
    },
    formSection: {
      gap: 16,
    },
    dropdownTrigger: {
      height: 40,
      backgroundColor: theme.colors.primary,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: 100,
      paddingHorizontal: 20,
      paddingVertical: 10,
      borderRadius: 5,
    },
    triggerText: {
      fontSize: 16,
    },
    fieldGroup: {
      gap: 16,
    },
    footer: {
      paddingHorizontal: 16,
    },
  }),
);
