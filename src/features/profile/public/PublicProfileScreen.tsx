import React, { useCallback, useState, memo, useMemo } from 'react';
import { StyleSheet, View, StatusBar, Alert } from 'react-native';
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@shared/components';
import { TabView, TabBar, SceneMap } from 'react-native-tab-view';
import {
  ActionIcon,
  GalleryInfo,
  PersonalInfo,
  ProfessionalInfo,
  ReligionInfo,
} from '../components';
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { goBack } from '@app/navigations';
import { PublicProfileHeader } from './components';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '@app/navigations/types';
import { LikeIcon, MessageIcon, ShortlistOutlineIcon } from '@assets/icons';
import useSWR from 'swr';
import { getUserProfileImage } from '@services/logic';

const PublicProfileScreen = ({
  navigation,
  route,
}: NativeStackScreenProps<RootStackParamList, 'PublicProfile'>) => {
  const { userId } = route.params;
  const { data, error, isLoading } = useSWR(['userProfileImage', userId], () =>
    getUserProfileImage(userId),
  );

  const styles = useThemeStyle();
  const { theme } = useTheme();
  const { top, bottom } = useSafeAreaInsets();

  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'personal-info', title: 'Personal Info' },
    { key: 'religion-info', title: 'Religion Info' },
    { key: 'professional-info', title: 'Professional Info' },
    { key: 'gallery-info', title: 'Gallery' },
  ]);

  const snapPoints = useMemo(
    () => [
      theme.dimensions.screenHeight * 0.65,
      theme.dimensions.screenHeight * 0.8,
    ],
    [theme.dimensions.screenHeight],
  );

  const renderTabBar = useCallback(
    (props: any) => (
      <TabBar
        {...props}
        indicatorStyle={styles.indicator}
        style={styles.tabBar}
        scrollEnabled
        activeColor={theme.colors.primary}
        inactiveColor={theme.colors.textDisabled}
        labelStyle={styles.label}
        tabStyle={{ backgroundColor: 'transparent' }}
      />
    ),
    [styles, theme],
  );

  const renderScene = SceneMap({
    'personal-info': memo(() => (
      <BottomSheetScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <PersonalInfo userId={userId} />
      </BottomSheetScrollView>
    )),
    'religion-info': memo(() => (
      <BottomSheetScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <ReligionInfo userId={userId} />
      </BottomSheetScrollView>
    )),
    'professional-info': memo(() => (
      <BottomSheetScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <ProfessionalInfo userId={userId} />
      </BottomSheetScrollView>
    )),
    'gallery-info': memo(() => (
      <BottomSheetScrollView
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <GalleryInfo userId={userId} />
      </BottomSheetScrollView>
    )),
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <PublicProfileHeader
        title="Profile"
        backgroundImage={
          data?.data?.data?.profileImageUrl ??
          'https://images.unsplash.com/photo-1662967221311-1153979919a6?q=80&w=2232&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
        }
        topInset={top}
        onBack={() => goBack()}
        onSendInterest={() => console.log('Send Interest')}
        onCrownPress={() => Alert.alert('Crown Pressed')}
        onMenuPress={() => Alert.alert('Menu Pressed')}
      />

      <BottomSheet
        index={0}
        snapPoints={snapPoints}
        topInset={0}
        enableDynamicSizing={false}
        handleComponent={() => (
          <View style={styles.actionContainer}>
            <ActionIcon icon={<LikeIcon />} />

            <ActionIcon
              icon={<MessageIcon />}
              size={80}
              gradientColors={[theme.colors.primary, theme.colors.secondary]}
            />

            <ActionIcon icon={<ShortlistOutlineIcon />} />
          </View>
        )}
        style={{}}
      >
        <View
          style={[
            styles.cardContainer,
            {
              paddingBottom: bottom,
            },
          ]}
        >
          <Button title="Send Verification" />
          <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            initialLayout={{ width: theme.dimensions.screenWidth }}
            renderTabBar={renderTabBar}
            lazy
            lazyPreloadDistance={0}
            swipeEnabled={false}
            overScrollMode={'auto'}
          />
        </View>
      </BottomSheet>
    </View>
  );
};

export default PublicProfileScreen;
const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    imageBackground: {
      width: theme.dimensions.screenWidth,
      height: theme.dimensions.screenHeight * 0.4,
      justifyContent: 'flex-start',
      padding: theme.spacing.md,
    },
    tabBar: {
      backgroundColor: 'transparent',
      shadowColor: theme.colors.shadowLight,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 3,
    },
    indicator: {
      backgroundColor: theme.colors.primary,
      height: 2,
      borderRadius: theme.borderRadius.sm,
    },
    label: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.text,
    },
    cardContainer: {
      flex: 1,
      paddingHorizontal: theme.spacing.md,
    },
    scroll: {
      flexGrow: 1,
    },
    scrollContent: {
      flex: 1,
      height: '100%',
    },
    contentContainer: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      shadowColor: theme.colors.shadowLight,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 6,
    },
    itemContainer: {
      padding: theme.spacing.sm,
      margin: theme.spacing.sm,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    actionContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.lg,
      height: 100,
      marginTop: -50,
    },
  }),
);
