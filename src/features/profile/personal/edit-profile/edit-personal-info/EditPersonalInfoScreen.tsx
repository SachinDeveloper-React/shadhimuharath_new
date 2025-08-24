import {
  ActivityIndicator,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  Button,
  Header,
  Input,
  KeyboardAvoidingView,
  ScreenBackground,
  Text,
} from '@shared/components';
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';
import { genderOptions, locations, profileOptions } from '@config/constent';
import { useEditPersionalStore } from '@app/stores';
import { convertDateToDec25_2035 } from '@utils/formattedDate';
import CalenderSVG from '@assets/icons/calender.svg';
import { Dropdown, MenuOption } from '@features/profile/setup';

type Props = {};

const EditPersonalInfo = (props: Props) => {
  const styles = useThemedStyles();
  const {
    profile,
    error,
    loading,
    emailVerificationLoading,
    updateField,
    getCities,
    getStates,
    getPersonalProfileInfo,
    editPersonalProfileInfo,
    sendOtpForEmailVerification,
  } = useEditPersionalStore();
  const states = getStates();
  const cities = getCities();

  const { theme } = useTheme();
  const [toggleModal, setToggleModal] = useState({
    gender: false,
    martialStatus: false,
    dob: false,
    diet: false,
    height: false,
    country: false,
    state: false,
    city: false,
  });

  const updateProfile = (field: keyof typeof profile, value: string) => {
    updateField(field, value);
  };

  useEffect(() => {
    getPersonalProfileInfo();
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
                flex: 0.6,
              },
            ]}
          >
            <Text variant="h2" color="#620B00" weight="medium">
              Full Name
            </Text>
            <Input
              placeholder="Full Name"
              inputMode="text"
              keyboardType="default"
              value={profile?.fullName}
              allowFontScaling
              onChangeText={text => updateProfile('fullName', text)}
            />
          </View>
          <View style={{ flex: 0.4 }}>
            <Dropdown
              title="Gender"
              visible={toggleModal.gender}
              value={profile.gender || 'Select'}
              handleOpen={() =>
                setToggleModal(prev => ({ ...prev, gender: true }))
              }
              handleClose={() =>
                setToggleModal(prev => ({ ...prev, gender: false }))
              }
            >
              <MenuOption
                onSelect={() => {
                  setToggleModal(prev => ({ ...prev, gender: false }));
                  updateProfile('gender', '');
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {genderOptions.map(c => (
                <MenuOption
                  key={c}
                  onSelect={() => {
                    setToggleModal(prev => ({ ...prev, gender: false }));
                    updateProfile('gender', c);
                  }}
                >
                  <Text>{c}</Text>
                </MenuOption>
              ))}
            </Dropdown>
          </View>
        </View>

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
              title="Date of birth"
              visible={false}
              value={convertDateToDec25_2035(profile?.dob) ?? 'DD/MM/YYYY'}
              handleOpen={() =>
                setToggleModal(prev => ({ ...prev, dob: true }))
              }
              handleClose={() =>
                setToggleModal(prev => ({ ...prev, dob: false }))
              }
              rightIcon={<CalenderSVG width={16} height={16} />}
            />
          </View>
          <View style={{ flex: 1 }}>
            <Dropdown
              title="Marital Status"
              visible={toggleModal.martialStatus}
              value={profile.martialStatus || 'Select'}
              handleOpen={() =>
                setToggleModal(prev => ({ ...prev, martialStatus: true }))
              }
              handleClose={() =>
                setToggleModal(prev => ({ ...prev, martialStatus: false }))
              }
            >
              <MenuOption
                onSelect={() => {
                  setToggleModal(prev => ({ ...prev, martialStatus: false }));
                  updateProfile('martialStatus', '');
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {profileOptions.maritalStatus.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    setToggleModal(prev => ({ ...prev, martialStatus: false }));
                    updateProfile('martialStatus', c.label);
                  }}
                >
                  <Text>{c?.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>
          </View>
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
            <Dropdown
              title="Height"
              visible={toggleModal.height}
              value={profile.height || 'Select'}
              handleOpen={() =>
                setToggleModal(prev => ({ ...prev, height: true }))
              }
              handleClose={() =>
                setToggleModal(prev => ({ ...prev, height: false }))
              }
            >
              <MenuOption
                onSelect={() => {
                  setToggleModal(prev => ({ ...prev, height: false }));
                  updateProfile('height', '');
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {profileOptions.height.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    setToggleModal(prev => ({ ...prev, height: false }));
                    updateProfile('height', c.label);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>
          </View>
          <View style={{ flex: 0.4 }}>
            <Dropdown
              title="Diet"
              visible={toggleModal.diet}
              value={profile.diet || 'Select'}
              handleOpen={() =>
                setToggleModal(prev => ({ ...prev, diet: true }))
              }
              handleClose={() =>
                setToggleModal(prev => ({ ...prev, diet: false }))
              }
            >
              <MenuOption
                onSelect={() => {
                  setToggleModal(prev => ({ ...prev, diet: false }));
                  updateProfile('diet', '');
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {profileOptions.diet.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    setToggleModal(prev => ({ ...prev, martialStatus: false }));
                    updateProfile('diet', c.value);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>
          </View>
        </View>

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
              title="Country"
              visible={toggleModal.country}
              value={profile.country || 'Select'}
              handleOpen={() =>
                setToggleModal(prev => ({ ...prev, country: true }))
              }
              handleClose={() =>
                setToggleModal(prev => ({ ...prev, country: false }))
              }
            >
              <MenuOption
                onSelect={() => {
                  setToggleModal(prev => ({ ...prev, country: false }));
                  updateProfile('country', '');
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {locations.map(c => (
                <MenuOption
                  key={c.code}
                  onSelect={() => {
                    setToggleModal(prev => ({ ...prev, country: false }));
                    updateProfile('country', c.code);
                    updateField('state', '');
                    updateField('city', '');
                  }}
                >
                  <Text>{c.country}</Text>
                </MenuOption>
              ))}
            </Dropdown>
          </View>
          <View style={{ flex: 1 }}>
            <Dropdown
              title="State"
              visible={toggleModal.state}
              value={profile.state || 'Select'}
              handleOpen={() =>
                setToggleModal(prev => ({ ...prev, state: true }))
              }
              handleClose={() =>
                setToggleModal(prev => ({ ...prev, state: false }))
              }
            >
              <MenuOption
                onSelect={() => {
                  setToggleModal(prev => ({ ...prev, state: false }));
                  updateProfile('state', '');
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {states.map(c => (
                <MenuOption
                  key={c.code}
                  onSelect={() => {
                    setToggleModal(prev => ({ ...prev, state: false }));
                    updateProfile('state', c.code);
                  }}
                >
                  <Text>{c.state}</Text>
                </MenuOption>
              ))}
            </Dropdown>
          </View>
        </View>

        <View>
          <Dropdown
            title="City"
            visible={toggleModal.city}
            value={profile.city || 'Select'}
            handleOpen={() => setToggleModal(prev => ({ ...prev, city: true }))}
            handleClose={() =>
              setToggleModal(prev => ({ ...prev, city: false }))
            }
          >
            <MenuOption
              onSelect={() => {
                setToggleModal(prev => ({ ...prev, city: false }));
                updateProfile('city', '');
              }}
            >
              <Text>Select</Text>
            </MenuOption>

            {cities.map(c => (
              <MenuOption
                key={c}
                onSelect={() => {
                  setToggleModal(prev => ({ ...prev, city: false }));
                  updateProfile('city', c);
                }}
              >
                <Text>{c}</Text>
              </MenuOption>
            ))}
          </Dropdown>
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
            <Text variant="h2" color="#620B00" weight="medium">
              District
            </Text>
            <Input
              placeholder="District"
              inputMode="text"
              keyboardType="default"
              value={profile?.district}
              allowFontScaling
              onChangeText={text => updateProfile('district', text)}
            />
          </View>

          <View
            style={[
              styles.fieldGroup,
              {
                flex: 0.6,
              },
            ]}
          >
            <Text variant="h2" color="#620B00" weight="medium">
              Block
            </Text>
            <Input
              placeholder="BLock"
              inputMode="text"
              keyboardType="default"
              value={profile?.block}
              allowFontScaling
              onChangeText={text => updateProfile('block', text)}
            />
          </View>
        </View>

        <View style={[styles.fieldGroup]}>
          <Text variant="h2" color="#620B00" weight="medium">
            Email
          </Text>
          <Input
            placeholder="email"
            inputMode="email"
            keyboardType="default"
            value={profile?.emailId}
            allowFontScaling
            onChangeText={text => updateProfile('emailId', text)}
            rightIcon={
              <TouchableOpacity
                disabled={emailVerificationLoading}
                onPress={sendOtpForEmailVerification}
              >
                {emailVerificationLoading ? (
                  <ActivityIndicator
                    size="small"
                    color={theme.colors.primary}
                  />
                ) : (
                  <Text style={{ color: theme.colors.primary }}>Verify</Text>
                )}
              </TouchableOpacity>
            }
          />
        </View>

        <Button
          title={loading ? 'Saving...' : 'Done'}
          disabled={loading}
          loading={loading}
          onPress={editPersonalProfileInfo}
        />
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
};

export default EditPersonalInfo;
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
      flexDirection: 'row',
      alignItems: 'center',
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
  }),
);
