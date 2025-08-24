import {
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  Button,
  Header,
  Input,
  KeyboardAvoidingView,
  ScreenBackground,
  Text,
} from '@shared/components';
import { Dropdown, MenuOption } from '@features/profile/setup';
import { highestQualification as highestQualificationList } from '@config/constent';
import { useEditEducationWorkStore } from '@app/stores';
import { useTheme } from '@app/providers';

type Props = {};

const EditProfessionalInfo = (props: Props) => {
  const [toggleModal, setToggleModal] = useState({
    highestQualification: false,
  });
  const { theme } = useTheme();
  const {
    annualIncome,
    college,
    error,
    highestQualification,
    loadProfileFromApi,
    loading,
    reset,
    setEducation,
    setWorkDetails,
    workDetails,
    editProfessionalProfileInfo,
  } = useEditEducationWorkStore();

  const collegeRef = useRef<TextInput>(null);
  const annualIncomeRef = useRef<TextInput>(null);
  const companyTypeRef = useRef<TextInput>(null);
  const positionRef = useRef<TextInput>(null);
  const companyNameRef = useRef<TextInput>(null);

  useEffect(() => {
    loadProfileFromApi();
  }, []);
  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <Header.Navigation title="Edit Personal" />

      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      )}

      {!loading && error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <KeyboardAvoidingView
        scrollEnable
        style={{
          zIndex: 9999,
        }}
        contentContainerStyle={{
          padding: 16,
          gap: 20,
        }}
      >
        <View style={styles.formSection}>
          <View
            style={[
              styles.fieldGroup,
              {
                flex: 1,
              },
            ]}
          >
            <Dropdown
              title="Highest Qual."
              titleVariant="h3"
              visible={toggleModal.highestQualification}
              value={highestQualification || 'Select'}
              handleOpen={() =>
                setToggleModal(() => ({ highestQualification: true }))
              }
              handleClose={() =>
                setToggleModal(() => ({ highestQualification: false }))
              }
            >
              <MenuOption
                onSelect={() => {
                  setToggleModal(() => ({ highestQualification: true }));
                  setEducation('', college ?? '', Number(annualIncome) ?? '');
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {highestQualificationList.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    setEducation(
                      c?.label,
                      college ?? '',
                      Number(annualIncome) ?? '',
                    );

                    setToggleModal(() => ({ highestQualification: false }));
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>
          </View>
        </View>

        <View
          style={[
            styles.fieldGroup,
            {
              flex: 1,
            },
          ]}
        >
          <Text variant="h3" color="#620B00" weight="medium">
            Collage
          </Text>
          <Input
            placeholder="Collage"
            inputMode="text"
            keyboardType="default"
            value={college ?? ''}
            allowFontScaling
            onChangeText={text => {
              setEducation(
                highestQualification ?? '',
                text ?? '',
                Number(annualIncome) ?? '',
              );
            }}
            onSubmitEditing={() => annualIncomeRef.current?.focus()}
            returnKeyType="next"
            returnKeyLabel="Next"
          />
        </View>

        <View style={styles.formSection}>
          <View
            style={[
              styles.fieldGroup,
              {
                flex: 0.6,
              },
            ]}
          >
            <Text variant="h3" color="#620B00" weight="medium">
              Annual Income
            </Text>
            <Input
              ref={annualIncomeRef}
              placeholder="Annual Income"
              inputMode="numeric"
              keyboardType="number-pad"
              returnKeyType="next"
              returnKeyLabel="Next"
              value={annualIncome?.toString() ?? ''}
              allowFontScaling
              onChangeText={text => {
                setEducation(
                  highestQualification ?? '',
                  college ?? '',
                  Number(text) ?? '',
                );
              }}
              onSubmitEditing={() => companyTypeRef.current?.focus()}
            />
          </View>

          <View
            style={[
              styles.fieldGroup,
              {
                flex: 0.4,
              },
            ]}
          >
            <Text variant="h3" color="#620B00" weight="medium">
              Working Sector
            </Text>
            <Input
              ref={companyTypeRef}
              placeholder="Working Sector"
              inputMode="text"
              keyboardType="default"
              value={workDetails?.companyType ?? ''}
              allowFontScaling
              onChangeText={text =>
                setWorkDetails({
                  companyName: workDetails?.companyName ?? '',
                  companyType: text,
                  position: workDetails?.position ?? '',
                })
              }
              returnKeyType="next"
              returnKeyLabel="Next"
              onSubmitEditing={() => positionRef.current?.focus()}
            />
          </View>
        </View>

        <View
          style={[
            styles.fieldGroup,
            {
              flex: 1,
            },
          ]}
        >
          <Text variant="h3" color="#620B00" weight="medium">
            Position
          </Text>
          <Input
            ref={positionRef}
            placeholder="Position"
            inputMode="text"
            keyboardType="default"
            value={workDetails?.position}
            allowFontScaling
            onChangeText={text =>
              setWorkDetails({
                companyName: workDetails?.companyName ?? '',
                companyType: workDetails?.companyType ?? '',
                position: text,
              })
            }
            returnKeyType="next"
            returnKeyLabel="Next"
            onSubmitEditing={() => companyNameRef.current?.focus()}
          />
        </View>

        <View
          style={[
            styles.fieldGroup,
            {
              flex: 1,
            },
          ]}
        >
          <Text variant="h3" color="#620B00" weight="medium">
            Company Name
          </Text>
          <Input
            ref={companyNameRef}
            placeholder="Company Name"
            inputMode="text"
            keyboardType="default"
            value={workDetails?.companyName}
            allowFontScaling
            onChangeText={text =>
              setWorkDetails({
                companyName: text,
                companyType: workDetails?.companyType ?? '',
                position: workDetails?.position ?? '',
              })
            }
            returnKeyType="send"
            returnKeyLabel="send"
            onSubmitEditing={editProfessionalProfileInfo}
          />
        </View>

        <Button
          title={loading ? 'Saving...' : 'Done'}
          disabled={loading}
          loading={loading}
          onPress={editProfessionalProfileInfo}
        />
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
};

export default EditProfessionalInfo;

const styles = StyleSheet.create({
  formSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  fieldGroup: {
    gap: 16,
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  errorContainer: {
    padding: 12,
    backgroundColor: '#FDECEA',
    borderRadius: 8,
    marginHorizontal: 16,
    marginBottom: 12,
  },
  errorText: {
    color: '#B00020',
    fontSize: 14,
  },
});
