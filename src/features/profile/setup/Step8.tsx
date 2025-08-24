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
import { CommunityNote, Dropdown, MenuOption } from './components';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SetupProfileStackParamList } from '@app/navigations/types';
import { useReligionSelector } from './hooks/useReligionSelector';
import { useCommunityStore } from '@app/stores';
import { toast } from '@utils/toast';
import { createProfileReligionInfo } from '@services/logic';
import { navigate } from '@app/navigations';

const Step8 = ({
  navigation,
}: NativeStackScreenProps<SetupProfileStackParamList, 'Step8'>) => {
  const styles = useThemedStyles();
  const {
    communities,
    religions,
    setSelectedCommunity,
    setSelectedReligion,
    setSelectedSubCommunity,
    subCommunities,
  } = useReligionSelector();
  const [loading, setLoading] = useState<boolean>(false);
  const { data, updateCommunity, validateFields } = useCommunityStore();
  const [visible, setVisible] = useState({
    religion: false,
    community: false,
    sub_community: false,
  });

  const toggleModal = (
    key: 'religion' | 'community' | 'sub_community',
    value: boolean,
  ) => {
    setVisible(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = async () => {
    try {
      setLoading(true);
      Keyboard?.dismiss();
      const { isValid, errors } = validateFields([
        'religion',
        'community',
        'subcommunity',
        'casteNoBar',
      ]);

      console.log('isValid', isValid);
      if (!isValid) {
        console.log('Validation errors:', errors);
        toast.show(
          errors?.religion ||
            errors?.community ||
            errors?.subcommunity ||
            errors?.casteNoBar ||
            '',
        );
        return;
      }

      const response = await createProfileReligionInfo(data);
      if (response?.statusCode === 201) {
        toast.show('Community details saved successfully.');
        navigate('SetupProfile', { screen: 'Step9' });
      } else if (response?.statusCode === 409) {
        toast.show(
          'This step has already been completed. Further changes are currently restricted. You may update this after completing your full profile.',
        );
        navigate('SetupProfile', { screen: 'Step9' });
      } else {
        toast.show(
          response?.message ||
            'Failed to save your community information. Please try again shortly.',
        );
      }
    } catch (error) {
      toast.show('Something went wrong. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <Header.Simple
        rightComponent={
          <CircularProgressBar progress={70} radius={25} strokeWidth={5} />
        }
      />

      <KeyboardAvoidingView scrollEnable={true}>
        <View style={styles.contentWrapper}>
          <View style={styles.formSection}>
            <Dropdown
              title="Your religion"
              visible={visible.religion}
              value={data?.religion ?? 'Select'}
              handleOpen={() => toggleModal('religion', true)}
              handleClose={() => toggleModal('religion', false)}
            >
              <MenuOption
                onSelect={() => {
                  toggleModal('religion', false);
                  updateCommunity({ religion: null });
                  setSelectedReligion(null);
                }}
              >
                <Text>Select</Text>
              </MenuOption>

              {religions.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    updateCommunity({
                      religion: c?.label,
                      community: null,
                      subcommunity: null,
                    });
                    setSelectedReligion(c?.label ?? '');
                    toggleModal('religion', false);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>
            <Dropdown
              title="Community"
              visible={visible.community}
              value={data?.community ?? 'Select'}
              handleOpen={() => toggleModal('community', true)}
              handleClose={() => toggleModal('community', false)}
            >
              <MenuOption
                onSelect={() => {
                  updateCommunity({ community: null });
                  setSelectedCommunity('Select');
                  toggleModal('community', false);
                }}
              >
                <Text>Select</Text>
              </MenuOption>
              {communities.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    updateCommunity({ community: c?.label });
                    setSelectedCommunity(c?.label ?? '');
                    toggleModal('community', false);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>
            <Dropdown
              title="Sub-Community"
              visible={visible.sub_community}
              value={data?.subcommunity ?? 'Select'}
              handleOpen={() => toggleModal('sub_community', true)}
              handleClose={() => toggleModal('sub_community', false)}
            >
              <MenuOption
                onSelect={() => {
                  setSelectedSubCommunity(null);
                  updateCommunity({ subcommunity: null });
                  toggleModal('sub_community', false);
                }}
              >
                <Text>Select</Text>
              </MenuOption>
              {subCommunities.map(c => (
                <MenuOption
                  key={c.value}
                  onSelect={() => {
                    setSelectedSubCommunity(c?.label ?? '');
                    updateCommunity({ subcommunity: c?.label });
                    toggleModal('sub_community', false);
                  }}
                >
                  <Text>{c.label}</Text>
                </MenuOption>
              ))}
            </Dropdown>

            <CommunityNote
              selected={data?.casteNoBar}
              onPress={() => updateCommunity({ casteNoBar: !data?.casteNoBar })}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
      <View style={styles.footer}>
        <Button title="Continue" loading={loading} onPress={handleNext} />
      </View>
    </ScreenBackground>
  );
};

export default Step8;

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
