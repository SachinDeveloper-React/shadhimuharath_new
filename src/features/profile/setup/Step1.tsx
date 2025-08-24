import { StatusBar, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import {
  Button,
  CircularProgressBar,
  Header,
  ScreenBackground,
  Text,
} from '@shared/components';
import { createThemedStyles, useThemeColors } from '@app/providers';
import { Theme } from 'types';
import { TabSelector } from './components';
import { width } from '@config/theme/dimensions';
import { navigate } from '@app/navigations';
import { useAuthStore, useProfileStore } from '@app/stores';
import { toast } from '@utils/toast';

type Props = {};

const profileOptions = [
  'Self',
  'Son',
  'Daughter',
  'Brother',
  'Sister',
  'Friend',
  'Relative',
];

const genderOptions = ['Male', 'Female'];
const profileItemWidth = (width - 32) / 3;
const genderItemWidth = (width - 32) / 2;
const Step1 = (props: Props) => {
  const { profile, updateProfile, validateFields } = useProfileStore();
  const styles = useThemedStyles();

  const handleNext = () => {
    useAuthStore.getState().markProfileComplete();
    console.log('efd', useAuthStore.getState().profileComplete);
    // const { isValid, errors } = validateFields([
    //   'profileFor',
    //   'fullName',
    //   'gender',
    // ]);

    // if (!isValid) {
    //   console.log('Validation errors:', errors);
    //   toast.show(errors?.profileFor || errors?.gender || '');
    //   return;
    // }

    // navigate('SetupProfile', {
    //   screen: 'Step2',
    // });
  };

  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <Header.Simple
        rightComponent={
          <CircularProgressBar progress={0} radius={25} strokeWidth={5} />
        }
      />
      <View style={styles.screenContainer}>
        <View style={styles.sectionContainer}>
          <View style={styles.subSection}>
            <Text
              variant="h2"
              weight="medium"
              color={useThemeColors().primaryDark}
            >
              This Profile is for
            </Text>
            <View style={styles.optionsGrid}>
              {profileOptions.map(option => (
                <TabSelector
                  key={option}
                  label={option}
                  selected={profile.profileFor}
                  onSelect={() => updateProfile({ profileFor: option })}
                  itemWidth={profileItemWidth}
                />
              ))}
            </View>
          </View>

          <View style={styles.subSection}>
            <Text variant="h2" weight="medium">
              Your Gender
            </Text>
            <View style={styles.optionsGrid}>
              {genderOptions.map(option => (
                <TabSelector
                  key={option}
                  label={option}
                  selected={profile?.gender}
                  onSelect={() => updateProfile({ gender: option })}
                  itemWidth={genderItemWidth}
                />
              ))}
            </View>
          </View>
        </View>
        <Button title="Continue" onPress={handleNext} />
      </View>
    </ScreenBackground>
  );
};

export default Step1;

const useThemedStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    screenContainer: {
      flex: 1,
      flexDirection: 'column',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      zIndex: 99,
    },
    sectionContainer: {
      flexDirection: 'column',
      gap: 20,
    },
    subSection: {
      flexDirection: 'column',
      gap: 10,
    },
    title: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.regular,
      color: theme.colors.primaryLight,
      marginBottom: theme.spacing.sm,
      marginTop: theme.spacing.lg,
    },
    optionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
  }),
);
