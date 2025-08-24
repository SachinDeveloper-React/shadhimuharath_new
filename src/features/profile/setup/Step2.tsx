import { Keyboard, StatusBar, StyleSheet, TextInput, View } from 'react-native';
import React, { useRef, useState } from 'react';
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
import { Dropdown, MenuOption } from './components';
import { useLocationSelector } from './hooks/useLocationSelector';
import { useProfileStore } from '@app/stores';
import { toast } from '@utils/toast';
import { navigate } from '@app/navigations';

const Step2 = () => {
  const styles = useThemedStyles();
  const {
    countries,
    states,
    cities,
    setSelectedCountry,
    setSelectedState,
    setSelectedCity,
  } = useLocationSelector();
  const districtRef = useRef<TextInput>(null);
  const blockRef = useRef<TextInput>(null);

  const { profile, updateProfile, validateFields } = useProfileStore();

  const [visible, setVisible] = useState({
    country: false,
    state: false,
    city: false,
  });

  const toggleModal = (key: 'country' | 'state' | 'city', value: boolean) => {
    setVisible(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    Keyboard?.dismiss();
    const { isValid, errors } = validateFields([
      'country',
      'state',
      'city',
      'district',
      'block',
    ]);

    if (!isValid) {
      console.log('Validation errors:', errors);
      toast.show(
        errors?.country ||
          errors?.state ||
          errors?.city ||
          errors?.district ||
          errors?.block ||
          '',
      );
      return;
    }

    navigate('SetupProfile', {
      screen: 'Step3',
    });
  };
  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <Header.Simple
        rightComponent={
          <CircularProgressBar progress={20} radius={25} strokeWidth={5} />
        }
      />

      <KeyboardAvoidingView scrollEnable={true}>
        <View style={styles.contentWrapper}>
          <View style={styles.formSection}>
            <Dropdown
              title="Country"
              visible={visible.country}
              value={profile?.country ?? 'Select'}
              handleOpen={() => toggleModal('country', true)}
              handleClose={() => toggleModal('country', false)}
            >
              <MenuOption
                onSelect={() => {
                  toggleModal('country', false);
                  setSelectedCountry(null);
                  updateProfile({ country: null });
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {countries.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    updateProfile({ country: c?.label });
                    setSelectedCountry(c?.label ?? '');
                    toggleModal('country', false);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>
            <Dropdown
              title="State"
              visible={visible.state}
              value={profile?.state ?? 'Select'}
              handleOpen={() => toggleModal('state', true)}
              handleClose={() => toggleModal('state', false)}
            >
              <MenuOption
                onSelect={() => {
                  setSelectedState('Select');
                  toggleModal('state', false);
                  updateProfile({ state: null });
                }}
              >
                <Text>Select</Text>
              </MenuOption>
              {states.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    updateProfile({ state: c?.label });
                    setSelectedState(c?.label ?? '');
                    toggleModal('state', false);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>
            <Dropdown
              title="City"
              visible={visible.city}
              value={profile?.city ?? 'Select'}
              handleOpen={() => toggleModal('city', true)}
              handleClose={() => toggleModal('city', false)}
            >
              <MenuOption
                onSelect={() => {
                  setSelectedCity('Select');
                  toggleModal('city', false);
                  updateProfile({ city: null });
                }}
              >
                <Text>Select</Text>
              </MenuOption>
              {cities.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    updateProfile({ city: c?.label });
                    setSelectedCity(c?.label ?? '');
                    toggleModal('city', false);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>

            <View style={styles.fieldGroup}>
              <Text variant="h2" color="#620B00" weight="medium">
                District
              </Text>
              <Input
                ref={districtRef}
                placeholder="District"
                inputMode="text"
                keyboardType="default"
                onChangeText={text => updateProfile({ district: text })}
                value={profile?.district}
                enterKeyHint="next"
                returnKeyType="next"
                onSubmitEditing={() => {
                  blockRef.current?.focus();
                }}
              />
            </View>
            <View style={styles.fieldGroup}>
              <Text variant="h2" color="#620B00" weight="medium">
                Block
              </Text>
              <Input
                ref={blockRef}
                placeholder="Block"
                inputMode="text"
                keyboardType="default"
                onChangeText={text => updateProfile({ block: text })}
                value={profile?.block}
                enterKeyHint="done"
                returnKeyType="done"
                onSubmitEditing={handleNext}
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

export default Step2;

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
