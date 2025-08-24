import { ActivityIndicator, StatusBar, StyleSheet, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { Button, Header, ScreenBackground, Text } from '@shared/components';
import { createThemedStyles, useTheme } from '@app/providers';

import { religionOptions } from '@config/constent';
import { useEditReligionStore } from '@app/stores';
import { Dropdown, MenuOption } from '@features/profile/setup';

type Props = {};

const EditReligionInfo = (props: Props) => {
  const styles = useThemedStyles();
  const {
    selectedReligion,
    selectedCommunity,
    selectedSubCommunity,
    setReligion,
    setCommunity,
    setSubCommunity,
    getCommunities,
    getSubCommunities,
    loading,
    getReligionProfileInfo,
    editReligionProfileInfo,
    error,
  } = useEditReligionStore();

  const communities = getCommunities();
  const subCommunities = getSubCommunities();
  const { theme } = useTheme();
  const [toggleModal, setToggleModal] = useState({
    religion: false,
    community: false,
    subCommunity: false,
  });

  useEffect(() => {
    getReligionProfileInfo();
  }, []);
  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <Header.Navigation title="Edit Religion" />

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

      <View style={{ flex: 1, padding: 16 }}>
        <View style={{ flex: 1, gap: 20 }}>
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
                title="Religion"
                visible={toggleModal.religion}
                value={selectedReligion || 'Select'}
                handleOpen={() =>
                  setToggleModal(prev => ({ ...prev, religion: true }))
                }
                handleClose={() =>
                  setToggleModal(prev => ({ ...prev, religion: false }))
                }
              >
                <MenuOption
                  onSelect={() => {
                    setToggleModal(prev => ({ ...prev, religion: false }));
                    setReligion('');
                  }}
                >
                  <Text>Select</Text>
                </MenuOption>

                {religionOptions.map(c => (
                  <MenuOption
                    key={c.value}
                    onSelect={() => {
                      setToggleModal(prev => ({ ...prev, religion: false }));
                      setReligion(c.value);
                    }}
                  >
                    <Text>{c?.label}</Text>
                  </MenuOption>
                ))}
              </Dropdown>
            </View>
            <View style={{ flex: 1 }}>
              <Dropdown
                title="Community"
                visible={toggleModal.community}
                value={selectedCommunity || 'Select'}
                handleOpen={() =>
                  setToggleModal(prev => ({ ...prev, community: true }))
                }
                handleClose={() => {
                  setToggleModal(prev => ({ ...prev, community: false }));
                }}
              >
                <MenuOption
                  onSelect={() => {
                    setToggleModal(prev => ({ ...prev, community: false }));
                    setCommunity('');
                  }}
                >
                  <Text>Select</Text>
                </MenuOption>

                {communities.map(c => (
                  <MenuOption
                    key={c.value}
                    onSelect={() => {
                      setToggleModal(prev => ({ ...prev, community: false }));
                      setCommunity(c.value);
                    }}
                  >
                    <Text>{c?.label}</Text>
                  </MenuOption>
                ))}
              </Dropdown>
            </View>
          </View>
          <View>
            <Dropdown
              title="Sub Community"
              visible={toggleModal.subCommunity}
              value={selectedSubCommunity || 'Select'}
              handleOpen={() =>
                setToggleModal(prev => ({ ...prev, subCommunity: true }))
              }
              handleClose={() => {
                setToggleModal(prev => ({ ...prev, subCommunity: false }));
              }}
            >
              <MenuOption
                onSelect={() => {
                  setToggleModal(prev => ({ ...prev, subCommunity: false }));
                  setSubCommunity('');
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {subCommunities.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    setToggleModal(prev => ({ ...prev, subCommunity: false }));
                    setSubCommunity(c.value);
                  }}
                >
                  <Text>{c?.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>
          </View>
        </View>

        <Button
          title={loading ? 'Saving...' : 'Done'}
          disabled={loading}
          loading={loading}
          onPress={editReligionProfileInfo}
        />
      </View>
    </ScreenBackground>
  );
};

export default EditReligionInfo;

const useThemedStyles = createThemedStyles(() =>
  StyleSheet.create({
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
  }),
);
