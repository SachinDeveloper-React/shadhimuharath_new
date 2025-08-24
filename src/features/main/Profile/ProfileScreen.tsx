import React, { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import useSWR from 'swr';
import { navigate } from '@app/navigations';
import { CustomOptionItem } from './components';
import { profileList } from './constants';
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';
import { getUserProfileSummary } from '@services/logic';
import { hexToRgba } from '@utils/hexToRgba';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { ProfileCard } from '@shared/components';
import { useAuthStore } from '@app/stores';
import { deleteToken } from '@app/widget';

const ProfileScreen = () => {
  const styles = useThemeStyles();
  const { theme } = useTheme();
  const [deleteModal, setDeleteModal] = useState(false);

  const {
    data: user,
    error,
    isLoading,
  } = useSWR('userProfileSummary', getUserProfileSummary);

  if (error) return <Text>{error.message || 'Failed to load profile'}</Text>;

  const renderHeader = () => (
    <>
      {isLoading ? (
        <SkeletonPlaceholder borderRadius={8}>
          <SkeletonPlaceholder.Item
            flexDirection="row"
            alignItems="center"
            marginBottom={20}
            borderRadius={theme.spacing.lg}
          >
            <SkeletonPlaceholder.Item width={'100%'} height={129} />
          </SkeletonPlaceholder.Item>
        </SkeletonPlaceholder>
      ) : (
        <ProfileCard
          pregressActive={false}
          profileUri={user?.data?.data?.profileImage}
          profileName={user?.data?.data?.fullName}
          profileAddress={user?.data?.data?.location}
        />
      )}
    </>
  );

  const renderSubItem = ({ item }: any) => (
    <CustomOptionItem
      title={item.title}
      leftIcon={<item.leftIcon />}
      rightIcon={<item.rightIcon />}
      onPress={async () => {
        if (item?.navigation === 'Logout') {
          await deleteToken();
          await useAuthStore.getState().logout();
        } else if (item?.navigation === 'Delete') {
          setDeleteModal(true);
        } else {
          navigate(item?.navigation as any);
        }
      }}
    />
  );

  const renderSection = ({ item }: any) => (
    <View style={styles.section}>
      <FlatList
        data={item.sublist}
        keyExtractor={subItem => subItem.id.toString()}
        renderItem={renderSubItem}
        scrollEnabled={false}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <FlatList
          data={profileList}
          renderItem={renderSection}
          keyExtractor={item => item.id.toString()}
          ListHeaderComponent={renderHeader}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 16 }}
        />
        {/* <CustomModal
          isVisible={deleteModal}
          closeModal={() => setDeleteModal(!deleteModal)}
        >
          <View style={{ gap: 20 }}>
            <Text
              style={{
                textAlign: 'center',
                fontSize: 16,
                color: '#C1645C',
                fontWeight: '700',
              }}
            >
              Delete Account
            </Text>
            <Text
              style={{
                textAlign: 'center',
                fontSize: 16,
                color: '#D36366',
                fontWeight: '400',
              }}
            >
              Are you sure want to delete Account?
            </Text>
            <Button title="Confirm" />
          </View>
        </CustomModal> */}
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const useThemeStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    container: {
      flex: 1,
      paddingHorizontal: theme.spacing.md,
      backgroundColor: theme.colors.background,
    },
    profileCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      padding: theme.spacing.md,
      borderRadius: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    logoutprofileCard: {
      backgroundColor: theme.colors.primary,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.md,
      padding: theme.spacing.md,
      borderRadius: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    avatar: {
      width: 60,
      height: 60,
      borderRadius: 30,
    },
    whiteText: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.textInverse,
      fontFamily: theme.typography.fontFamilyBold,
    },
    addressText: {
      fontSize: theme.typography.fontSize.xs,
      fontWeight: theme.typography.fontWeight.regular,
      color: theme.colors.textSecondary,
      lineHeight: theme.typography.lineHeight.sm,
      fontFamily: theme.typography.fontFamily,
    },
    section: {
      marginBottom: theme.spacing.md,
      // backgroundColor: theme.colors.primaryLight || '2',
      backgroundColor: hexToRgba(theme.colors.primaryLight, 0.5),
      borderRadius: theme.spacing.sm,
      paddingVertical: theme.spacing.sm,
    },
    padded: {
      padding: 16,
    },
  }),
);
