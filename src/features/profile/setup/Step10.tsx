import React, { useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
} from 'react-native';
import {
  Button,
  CircularProgressBar,
  Header,
  Modal,
  ScreenBackground,
  Text,
} from '@shared/components';
import { createThemedStyles, useTheme } from '@app/providers';
import {
  Asset,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import { Theme } from 'types';
import { useToggleState } from '@shared/hooks';
import { resetAndNavigate } from '@app/navigations';
import {
  MediaUploadIcon,
  SecondryCameraIcon,
  SecondryGalleryIcon,
} from '@assets/icons';
import { createProfileGallery, createProfileImage } from '@services/logic';
import { toast } from '@utils/toast';
import { useAuthStore } from '@app/stores';

const Step10 = () => {
  const styles = useThemedStyles();
  const toggle = useToggleState();
  const { theme } = useTheme();
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [images, setImages] = useState<(Asset | null)[]>([
    null,
    null,
    null,
    null,
    null,
  ]);

  const handleImagePick = async (
    pickerFn: typeof launchCamera | typeof launchImageLibrary,
  ) => {
    const result = await pickerFn({ mediaType: 'photo', quality: 0.7 });
    const uri = result.assets?.[0]?.uri;
    if (uri && selectedIndex !== null) {
      const updatedImages = [...images];
      updatedImages[selectedIndex] = result.assets?.[0] ?? null;
      setImages(updatedImages);
    }
    toggle.onFalse();
    setSelectedIndex(null);
  };

  const handleNext = async () => {
    try {
      setLoading(true);
      const validImages: Asset[] = images.filter(Boolean) as Asset[];

      if (validImages.length <= 5) {
        toast.show('Please select at least 5 valid photos.');
        return;
      }

      const response = await createProfileGallery(validImages);

      if (response?.statusCode === 201 && !response?.error) {
        toast.show('Your gallery has been uploaded successfully.');
        useAuthStore.getState().markProfileComplete();
        resetAndNavigate('Drawer');
      } else {
        toast.show(
          response?.message ||
            'We were unable to upload your images. Please try again later.',
        );
      }
    } catch (error) {
      console.error('Gallery upload error:', error);
      toast.show('Something went wrong while uploading. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderPhotoBox = (index: number, boxStyle: any) => (
    <TouchableOpacity
      key={index}
      onPress={() => {
        setSelectedIndex(index);
        toggle.onTrue();
      }}
      style={[styles.uploadBox, boxStyle, !images[index] && styles.dottedBox]}
      activeOpacity={0.7}
    >
      {images[index] ? (
        <Image
          source={{ uri: images[index]!.uri }}
          style={[
            {
              width: boxStyle.width,
              height: boxStyle.height,
              borderRadius: 8,
            },
          ]}
          resizeMode="cover"
        />
      ) : (
        <MediaUploadIcon width={boxStyle.iconSize} height={boxStyle.iconSize} />
      )}
    </TouchableOpacity>
  );

  return (
    <ScreenBackground>
      <StatusBar barStyle="dark-content" />
      <Header.Simple
        rightComponent={
          <CircularProgressBar progress={80} radius={25} strokeWidth={5} />
        }
      />

      <View style={styles.container}>
        <View>
          <View style={styles.titleContainer}>
            <Text variant="h2" weight="bold">
              Upload Your Gallery Photos
            </Text>
            <Text
              variant="body"
              weight="light"
              adjustsFontSizeToFit
              color="#828282CC"
              style={styles.subtitle}
            >
              To Boost Your Daily Match Potential, include Your Photos
            </Text>
          </View>

          <View style={styles.galleryContainer}>
            <View style={styles.row}>
              {renderPhotoBox(0, {
                height: 185,
                width: theme.dimensions.screenWidth / 2 - 32,
                iconSize: 53,
              })}
              {renderPhotoBox(1, {
                height: 185,
                width: theme.dimensions.screenWidth / 2 - 32,
                iconSize: 53,
              })}
            </View>
            <View style={styles.row}>
              {[2, 3, 4].map(i =>
                renderPhotoBox(i, {
                  height: 72,
                  width: theme.dimensions.screenWidth / 3 - 32,
                  iconSize: 32,
                }),
              )}
            </View>
          </View>
        </View>

        <View style={styles.buttonWrapper}>
          <Button title="Continue" loading={loading} onPress={handleNext} />
        </View>
      </View>

      <Modal
        visible={toggle.toggle}
        onClose={() => {
          toggle.onFalse();
          setSelectedIndex(null);
        }}
      >
        <View style={styles.modalActions}>
          <TouchableOpacity onPress={() => handleImagePick(launchCamera)}>
            <SecondryCameraIcon />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleImagePick(launchImageLibrary)}>
            <SecondryGalleryIcon />
          </TouchableOpacity>
        </View>
      </Modal>
    </ScreenBackground>
  );
};

export default Step10;

const useThemedStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    titleContainer: {
      alignItems: 'center',
      gap: 10,
      marginTop: theme.spacing.lg,
    },
    subtitle: {
      textAlign: 'center',
      marginHorizontal: 53,
    },
    galleryContainer: {
      flexDirection: 'column',
      gap: 20,
      marginTop: 20,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: 20,
      gap: 10,
    },
    uploadBox: {
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#E1E1E166',
    },
    dottedBox: {
      borderWidth: 0.5,
      borderStyle: 'dotted',
      borderColor: theme.colors.primary,
    },
    buttonWrapper: {
      marginHorizontal: theme.spacing.md,
    },
    modalActions: {
      flexDirection: 'row',
      gap: 20,
    },
  }),
);
