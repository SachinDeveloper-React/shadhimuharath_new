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
import { useEducationWorkStore } from '@app/stores';
import { toast } from '@utils/toast';
import { navigate } from '@app/navigations';
import { createProfileProfessionalInfo } from '@services/logic';

const Step7 = () => {
  const {
    educationWork,
    updateWorkDetails,
    updateEducationWork,
    validateFields,
  } = useEducationWorkStore();
  const styles = useThemedStyles();
  const [loading, setLoading] = useState(false);
  const companyTypeRef = useRef<TextInput>(null);
  const designationRef = useRef<TextInput>(null);
  const companyNameRef = useRef<TextInput>(null);

  const handleNext = async () => {
    try {
      setLoading(true);
      Keyboard?.dismiss();
      const { isValid, errors } = validateFields([
        'annualIncome',
        'workDetails.companyType',
        'workDetails.position',
        'workDetails.companyName',
      ]);

      if (!isValid) {
        console.log('Validation errors:', errors);
        toast.show(errors?.highestQualification || errors?.college || '');
        return;
      }

      const response = await createProfileProfessionalInfo(educationWork);
      if (response?.statusCode === 201) {
        toast.show('Your professional details have been saved successfully.');
        navigate('SetupProfile', { screen: 'Step8' });
      } else if (response?.statusCode === 409) {
        toast.show(
          'This step has already been completed. You cannot make changes at this time. Please try again after your full profile is completed.',
        );
        navigate('SetupProfile', { screen: 'Step8' });
      } else {
        toast.show(
          response?.message ||
            'We couldn’t save your professional information. Please try again later.',
        );
      }
    } catch (error) {
      toast.show('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <Header.Simple
        rightComponent={
          <CircularProgressBar progress={60} radius={25} strokeWidth={5} />
        }
      />

      <KeyboardAvoidingView scrollEnable={true}>
        <View style={styles.contentWrapper}>
          <View style={styles.formSection}>
            <View style={styles.fieldGroup}>
              <Text variant="h2" color="#620B00" weight="medium">
                Annual income
              </Text>
              <Input
                placeholder="Annual Income"
                keyboardAppearance="default"
                keyboardType="number-pad"
                inputMode="numeric"
                value={educationWork?.annualIncome.toString()}
                onChangeText={text =>
                  updateEducationWork({ annualIncome: Number(text) })
                }
                returnKeyType="next"
                onSubmitEditing={() => companyTypeRef.current?.focus()}
              />
            </View>
            <View style={styles.fieldGroup}>
              <Text variant="h2" color="#620B00" weight="medium">
                Work Details
              </Text>
              <Input
                ref={companyTypeRef}
                inputMode="text"
                keyboardAppearance="default"
                keyboardType="default"
                placeholder="Company Type"
                returnKeyType="next"
                value={educationWork?.workDetails?.companyType.toString()}
                onChangeText={text => updateWorkDetails({ companyType: text })}
                onSubmitEditing={() => designationRef.current?.focus()}
              />

              <Input
                ref={designationRef}
                placeholder="Designation"
                returnKeyType="next"
                inputMode="text"
                keyboardAppearance="default"
                keyboardType="default"
                value={educationWork?.workDetails?.position.toString()}
                onChangeText={text => updateWorkDetails({ position: text })}
                onSubmitEditing={() => companyNameRef.current?.focus()}
              />

              <Input
                ref={companyNameRef}
                placeholder="Company Name"
                returnKeyType="done"
                inputMode="text"
                keyboardAppearance="default"
                keyboardType="default"
                value={educationWork?.workDetails?.companyName.toString()}
                onChangeText={text => updateWorkDetails({ companyName: text })}
                onSubmitEditing={handleNext}
              />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
      <View style={styles.footer}>
        <Button title="Continue" loading={loading} onPress={handleNext} />
      </View>
    </ScreenBackground>
  );
};

export default Step7;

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
