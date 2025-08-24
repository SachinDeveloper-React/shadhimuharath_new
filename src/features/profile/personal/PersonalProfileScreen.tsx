import { StyleSheet, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';
import { ProfileAvatar, ProfileMenuList } from './components';
import { CardHeader, Modal, PhotoBox, Text } from '@shared/components';
import { SecondryCameraIcon, SecondryGalleryIcon } from '@assets/icons';
import { useToggleState } from '@shared/hooks';
import {
  Asset,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import { useGalleryStore } from '@app/stores';
import {
  getUserGalleryImages,
  getUserProfileLikeCount,
  getUserProfileSummary,
} from '@services/logic';
import useSWR from 'swr';
import { Loader } from '@shared/feedback';
import { navigate } from '@app/navigations';

type Props = {};

const fetcher = async () => {
  const results = await Promise.all([
    getUserProfileSummary(),
    getUserProfileLikeCount(),
    getUserGalleryImages(),
  ]);
  return results;
};
const PersonalProfileScreen = (props: Props) => {
  const styles = useThemeStyle();
  const toggle = useToggleState();
  const { theme } = useTheme();

  const { data, error, isLoading } = useSWR('personal-profile-data', fetcher);
  const { imagesUri, setSelectedIndex, handleImagePick } = useGalleryStore();

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return;
  }

  const profileImage = data![0].data?.data?.profileImage;
  const count = data![1]?.data.data?.LikesCount;

  return (
    <View style={styles.container}>
      <ProfileAvatar
        imageUri={profileImage}
        likesCount={count}
        onCameraPress={() => console.log('Camera pressed')}
      />

      <ProfileMenuList
        items={[
          { label: 'Personal Info', value: 'personal' },
          { label: 'Religion Info', value: 'religion' },
          { label: 'Professional Info', value: 'professional' },
        ]}
        onItemPress={item => {
          const navigateMenu: any = {
            personal: 'EditPersonalInfo',
            professional: 'EditProfessionalInfo',
            religion: 'EditReligionInfo',
          };

          navigate(navigateMenu[item.value]);
        }}
      />

      <CardHeader titile="Gallery" rightTitle="">
        <View style={styles.galleryContainer}>
          <View style={styles.row}>
            <PhotoBox
              index={0}
              boxStyle={{
                width: theme.dimensions.screenWidth / 2 - theme.spacing.md * 2,
                height: 230,
                iconSize: 53,
              }}
              imageUri={imagesUri[0]?.toString()}
              onPress={index => {
                setSelectedIndex(index);
                toggle.onTrue();
              }}
            />
            <PhotoBox
              index={1}
              boxStyle={{
                width: theme.dimensions.screenWidth / 2 - theme.spacing.md * 2,
                height: 230,
                iconSize: 53,
              }}
              imageUri={imagesUri[1]?.toString()}
              onPress={index => {
                setSelectedIndex(index);
                toggle.onTrue();
              }}
            />
          </View>
          <View style={styles.row}>
            {[2, 3, 4].map(i => (
              <PhotoBox
                key={i}
                index={i}
                boxStyle={{
                  width: theme.dimensions.screenWidth / 3 - 32,
                  height: 89,
                  iconSize: 32,
                }}
                imageUri={imagesUri[i]?.toString()}
                onPress={index => {
                  setSelectedIndex(index);
                  toggle.onTrue();
                }}
              />
            ))}
          </View>
        </View>
      </CardHeader>

      <Modal
        visible={toggle.toggle}
        onClose={() => {
          toggle.onFalse();
          setSelectedIndex(null);
        }}
      >
        <View style={styles.modalActions}>
          <TouchableOpacity
            onPress={() =>
              handleImagePick(launchCamera, () => toggle.onFalse())
            }
          >
            <SecondryCameraIcon />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              handleImagePick(launchImageLibrary, () => toggle.onFalse())
            }
          >
            <SecondryGalleryIcon />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

export default PersonalProfileScreen;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.md,
    },
    image: {
      width: '100%',
      height: '100%',
      overflow: 'hidden',
      borderRadius: theme.borderRadius.full,
    },
    list: {
      borderWidth: 1,
      borderColor: '#EACBC9',
      paddingVertical: 13,
      paddingHorizontal: 16,
      borderRadius: 12,
    },
    galleryContainer: {
      flexDirection: 'column',
      gap: 20,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 10,
    },
    modalActions: {
      flexDirection: 'row',
      gap: 20,
    },
  }),
);
