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
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';
import { Dropdown, MenuOption } from './components';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SetupProfileStackParamList } from '@app/navigations/types';
import { useEducationWorkStore } from '@app/stores';
import { toast } from '@utils/toast';
import { navigate } from '@app/navigations';
import { highestQualification } from '@config/constent';

const Step6 = ({
  navigation,
}: NativeStackScreenProps<SetupProfileStackParamList, 'Step6'>) => {
  const { theme } = useTheme();
  const styles = useThemedStyles();
  const { educationWork, updateEducationWork, validateFields } =
    useEducationWorkStore();
  const [visible, setVisible] = useState({
    highestQualification: false,
  });

  const toggleModal = (key: 'highestQualification', value: boolean) => {
    setVisible(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    Keyboard?.dismiss();
    const { isValid, errors } = validateFields([
      'highestQualification',
      'college',
    ]);

    if (!isValid) {
      console.log('Validation errors:', errors);
      toast.show(errors?.highestQualification || errors?.college || '');
      return;
    }

    navigate('SetupProfile', {
      screen: 'Step7',
    });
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
              title="Highest Qualification"
              visible={visible.highestQualification}
              value={educationWork.highestQualification || 'Select'}
              handleOpen={() => toggleModal('highestQualification', true)}
              handleClose={() => toggleModal('highestQualification', false)}
            >
              <MenuOption
                onSelect={() => {
                  toggleModal('highestQualification', false);
                  updateEducationWork({
                    highestQualification: '',
                    college: '',
                  });
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {highestQualification.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    updateEducationWork({
                      highestQualification: c?.label,
                    });

                    toggleModal('highestQualification', false);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>

            {educationWork.highestQualification && (
              <View style={styles.fieldGroup}>
                <Text
                  variant="h2"
                  color={theme?.colors?.primaryDark}
                  weight="medium"
                >
                  College
                </Text>
                <Input
                  placeholder="College Name"
                  value={educationWork?.college}
                  inputMode="text"
                  keyboardAppearance="default"
                  keyboardType="default"
                  returnKeyLabel="next"
                  returnKeyType="next"
                  onChangeText={text =>
                    updateEducationWork({
                      college: text,
                    })
                  }
                  onSubmitEditing={handleNext}
                />
              </View>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
      <View style={styles.footer}>
        <Button title="Continue" onPress={handleNext} />
      </View>
    </ScreenBackground>
  );
};

export default Step6;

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
