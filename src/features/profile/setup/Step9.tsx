import {
  Alert,
  Image,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import {
  Button,
  CircularProgressBar,
  Header,
  ScreenBackground,
} from '@shared/components';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';
import { Asset } from 'react-native-image-picker';
import { mediaPickerService } from '@utils/mediaPickerService';
import { navigate } from '@app/navigations';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PlusIcon, PrimaryCameraIcon } from '@assets/icons';
import { createProfileImage } from '@services/logic';
import { toast } from '@utils/toast';

type Props = {};

const Step9 = (props: Props) => {
  const styles = useThemedStyles();
  const { top } = useSafeAreaInsets();
  const [profilePhoto, setProfilePhoto] = useState<Asset | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const handleCamera = async () => {
    try {
      const asset = await mediaPickerService.pickFromGallery();
      if (asset) setProfilePhoto(asset);
    } catch (err) {
      Alert.alert('Camera error', err as string);
    }
  };

  const handleNext = async () => {
    try {
      setLoading(true);
      if (!profilePhoto) {
        toast.show('Please select a profile photo before proceeding.');
        return;
      }

      const response = await createProfileImage(profilePhoto);

      if (response?.statusCode === 201) {
        toast.show('Your profile photo has been uploaded successfully.');
        navigate('SetupProfile', { screen: 'Step10' });
      } else if (response?.statusCode === 409) {
        toast.show(
          'You have already uploaded a profile image. You cannot update it at this stage. Please try again after completing your profile.',
        );
        navigate('SetupProfile', { screen: 'Step10' });
      } else {
        toast.show(
          response?.message ||
            'Unable to upload your profile photo. Please try again.',
        );
      }
    } catch (error) {
      toast.show('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenBackground allow={false}>
      <StatusBar barStyle="light-content" />
      <View
        style={{
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'space-between',
          zIndex: 99,
        }}
      >
        <View>
          <Image
            source={require('@assets/image/halfcurve.png')}
            style={styles.headerImage}
            resizeMode="cover"
          />
          <View
            style={[
              styles.headerOverlay,
              {
                top: Platform.OS === 'ios' ? top : 0,
              },
            ]}
          >
            <Header.Simple
              rightComponent={
                <CircularProgressBar
                  progress={80}
                  radius={25}
                  strokeWidth={5}
                  color="white"
                  textStyle={{
                    color: 'white',
                  }}
                />
              }
            />
          </View>
          <View style={styles.photoPlaceholderBorder}>
            <Image
              source={{
                uri:
                  profilePhoto?.uri ||
                  'https://img.icons8.com/puffy-filled/200/user.png',
              }}
              style={styles.photoPlaceholder}
            />

            <TouchableOpacity
              onPress={handleCamera}
              style={{ position: 'absolute', bottom: -25 }}
            >
              <PlusIcon />
            </TouchableOpacity>
          </View>
          <View style={styles.textWrapper}>
            <View style={styles.headingWrapper}>
              <Text style={styles.heading}>Add photo</Text>
              <Text style={styles.heading}>to complete your profile</Text>
            </View>
            <Text style={styles.subtext}>
              Photo Privacy controls available in Setting
            </Text>
          </View>
          <TouchableOpacity onPress={handleCamera} style={styles.iconRow}>
            <PrimaryCameraIcon />
          </TouchableOpacity>
        </View>
        <View
          style={{
            paddingHorizontal: 16,
          }}
        >
          <Button title="Continue" loading={loading} onPress={handleNext} />
        </View>
      </View>
    </ScreenBackground>
  );
};

export default Step9;

const useThemedStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    headerImage: {
      width: theme.dimensions.screenWidth,
      height: theme.dimensions.screenWidth * 0.7,
    },
    headerOverlay: {
      ...StyleSheet.absoluteFillObject,
      marginTop: StatusBar?.currentHeight,
    },
    photoPlaceholderBorder: {
      position: 'relative',
      marginTop: -theme.spacing.xxl * 2,
      width: 162,
      height: 162,
      borderRadius: theme.borderRadius.full,
      alignSelf: 'center',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: theme.colors.primaryDark,
    },
    photoPlaceholder: {
      width: 148,
      height: 148,
      borderRadius: theme.borderRadius.full,
      backgroundColor: '#D9D9D9',
    },
    textWrapper: {
      alignItems: 'center',
      marginTop: theme.spacing.lg,
      gap: theme.spacing.xs,
    },
    headingWrapper: {
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
    heading: {
      color: theme.colors.primaryDark,
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.regular,
      letterSpacing: 2,
    },
    subtext: {
      color: theme.colors.textSecondary,
      fontSize: theme.typography.fontSize.xs,
      fontWeight: theme.typography.fontWeight.regular,
      textAlign: 'center',
      paddingHorizontal: theme.spacing.sm,
    },
    iconRow: {
      alignItems: 'center',
      alignSelf: 'center',
      gap: theme.spacing.sm,
      marginTop: theme.spacing.lg,
    },
  }),
);
