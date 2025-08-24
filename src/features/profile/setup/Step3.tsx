import { Keyboard, StatusBar, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import {
  Button,
  CalenderModal,
  CircularProgressBar,
  Header,
  Input,
  KeyboardAvoidingView,
  ScreenBackground,
  Text,
} from '@shared/components';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';
import { Dropdown } from './components';
import CalenderSVG from '@assets/icons/calender.svg';
import dayjs from 'dayjs';
import { useProfileStore } from '@app/stores';
import { toast } from '@utils/toast';
import { navigate } from '@app/navigations';
const Step3 = () => {
  const styles = useThemedStyles();
  const { profile, updateProfile, validateFields } = useProfileStore();

  const [visible, setVisible] = useState({
    calender: false,
  });

  const toggleModal = (key: 'calender', value: boolean) => {
    setVisible(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    Keyboard?.dismiss();
    const { isValid, errors } = validateFields(['fullName', 'dob']);

    if (!isValid) {
      console.log('Validation errors:', errors);
      toast.show(errors?.fullName || errors?.dob || '');
      return;
    }

    navigate('SetupProfile', {
      screen: 'Step4',
    });
  };

  const formattedDOB = profile?.dob
    ? dayjs(profile?.dob).format('DD MMM YYYY')
    : 'DD/MM/YYYY';

  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <Header.Simple
        rightComponent={
          <CircularProgressBar progress={30} radius={25} strokeWidth={5} />
        }
      />

      <KeyboardAvoidingView scrollEnable={true}>
        <View style={styles.contentWrapper}>
          <View style={styles.formSection}>
            <View style={styles.fieldGroup}>
              <Text variant="h2" color="#620B00" weight="medium">
                Full Name
              </Text>
              <Input
                placeholder="Full Name"
                inputMode="text"
                keyboardType="default"
                value={profile?.fullName}
                allowFontScaling
                onChangeText={text => updateProfile({ fullName: text })}
              />
            </View>
            <Dropdown
              title="Date of birth"
              visible={false}
              value={formattedDOB ?? 'DD/MM/YYYY'}
              handleOpen={() => toggleModal('calender', true)}
              handleClose={() => toggleModal('calender', false)}
              rightIcon={<CalenderSVG width={16} height={16} />}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
      <View style={styles.footer}>
        <Button title="Continue" onPress={handleNext} />
      </View>

      <CalenderModal
        visible={visible.calender}
        selectedDate={
          profile?.dob
            ? profile?.dob.toString()
            : new Date(new Date().setDate(-540)).toDateString()
        }
        onChange={({ date }) => updateProfile({ dob: date })}
        onCloseModal={() => toggleModal('calender', false)}
      />
    </ScreenBackground>
  );
};

export default Step3;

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
