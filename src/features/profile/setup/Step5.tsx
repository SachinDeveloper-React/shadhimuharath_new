import { Keyboard, StatusBar, StyleSheet, View } from 'react-native';
import React, { useState } from 'react';
import {
  Button,
  CircularProgressBar,
  Header,
  KeyboardAvoidingView,
  ScreenBackground,
  Text,
} from '@shared/components';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';
import { Dropdown, MenuOption } from './components';
import { profileOptions } from './helper';
import { useProfileStore } from '@app/stores';
import { toast } from '@utils/toast';
import { navigate } from '@app/navigations';
import { createProfilePersonalInfo } from '@services/logic';

const Step5 = () => {
  const styles = useThemedStyles();
  const { profile, updateProfile, validateFields } = useProfileStore();
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState({
    maritalStatus: false,
    height: false,
    diet: false,
  });

  const toggleModal = (
    key: 'maritalStatus' | 'height' | 'diet',
    value: boolean,
  ) => {
    setVisible(prev => ({ ...prev, [key]: value }));
  };
  const handleNext = async () => {
    try {
      setLoading(true);
      Keyboard?.dismiss();

      const { isValid, errors } = validateFields([
        'martialStatus',
        'height',
        'diet',
      ]);
      if (!isValid) {
        toast.show(
          errors.martialStatus ||
            errors.height ||
            errors.diet ||
            'Validation failed.',
        );
        return;
      }

      const response = await createProfilePersonalInfo(profile);

      if (response?.statusCode === 201) {
        navigate('SetupProfile', { screen: 'Step6' });
      } else if (response?.statusCode === 409) {
        toast.show(
          'You have already completed this step. You cannot modify it at this moment. Please try again after completing your full profile.',
        );

        navigate('SetupProfile', { screen: 'Step6' });
      } else {
        toast.show(response?.message || 'Failed to save personal information.');
      }
    } catch (error) {
      toast.show('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <Header.Simple
        rightComponent={
          <CircularProgressBar progress={50} radius={25} strokeWidth={5} />
        }
      />

      <KeyboardAvoidingView scrollEnable={true}>
        <View style={styles.contentWrapper}>
          <View style={styles.formSection}>
            <Dropdown
              title="Marital Status"
              visible={visible.maritalStatus}
              value={profile?.martialStatus || 'Select'}
              handleOpen={() => toggleModal('maritalStatus', true)}
              handleClose={() => toggleModal('maritalStatus', false)}
            >
              <MenuOption
                onSelect={() => {
                  toggleModal('maritalStatus', false);
                  updateProfile({ martialStatus: '' });
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {profileOptions.maritalStatus.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    updateProfile({ martialStatus: c?.label });
                    toggleModal('maritalStatus', false);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>

            <Dropdown
              title="Height"
              visible={visible.height}
              value={profile?.height || 'Select'}
              handleOpen={() => toggleModal('height', true)}
              handleClose={() => toggleModal('height', false)}
            >
              <MenuOption
                onSelect={() => {
                  toggleModal('height', false);
                  updateProfile({ height: '' });
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {profileOptions.height.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    updateProfile({
                      height: c?.label,
                    });
                    toggleModal('height', false);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>

            <Dropdown
              title="Diet"
              visible={visible.diet}
              value={profile?.diet || 'Select'}
              handleOpen={() => toggleModal('diet', true)}
              handleClose={() => toggleModal('diet', false)}
            >
              <MenuOption
                onSelect={() => {
                  toggleModal('diet', false);
                  updateProfile({
                    diet: '',
                  });
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {profileOptions.diet.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    updateProfile({
                      diet: c?.label,
                    });
                    toggleModal('diet', false);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>
          </View>
        </View>
      </KeyboardAvoidingView>
      <View style={styles.footer}>
        <Button title="Continue" loading={loading} onPress={handleNext} />
      </View>
    </ScreenBackground>
  );
};

export default Step5;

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
