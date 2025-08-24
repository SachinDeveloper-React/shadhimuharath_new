import {
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import React from 'react';
import { ProfileCompletion, UpgradeButton } from './components';
import {
  BaseProfileCard,
  CardHeader,
  Flatlist,
  ProfileCard,
  ProfileHighlightCard,
} from '@shared/components';
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';
import useHome from './hooks/useHome';
import { navigate } from '@app/navigations';

type Props = {};

const HomeScreen = (props: Props) => {
  const { theme } = useTheme();
  const styles = useThemeStyle();
  const { profileSummary, matchSummary, refreshing, onRefresh, loading } =
    useHome();

  if (loading) {
    return (
      <View>
        <ActivityIndicator />
      </View>
    );
  }
  if (profileSummary === null || matchSummary.length < 0) {
    return;
  }

  return (
    <SafeAreaView style={styles.container} accessibilityRole="summary">
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        accessible={true}
        accessibilityLabel="Main content scroll area"
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <ProfileCard
          profileUri={profileSummary?.profileImage}
          profileName={profileSummary?.fullName}
          profileAddress={profileSummary?.location}
        />
        <UpgradeButton />
        <CardHeader titile={'Matches'} rightTitle={'See All'}>
          <Flatlist
            horizontal
            data={matchSummary ?? []}
            keyExtractor={item => item.userId}
            snapToInterval={theme?.dimensions?.screenWidth}
            decelerationRate="fast"
            snapToAlignment="start"
            accessibilityLabel="List of new matches"
            accessibilityHint="Swipe left or right to see matches"
            renderItem={({ item }) => (
              <ProfileHighlightCard
                {...item}
                onPress={() =>
                  navigate('PublicProfile', {
                    userId: item?.userId,
                  })
                }
              />
            )}
          />
        </CardHeader>
        <ProfileCompletion />
        <CardHeader titile={'Matches'} rightTitle={'See All'}>
          <Flatlist
            horizontal
            data={matchSummary.reverse()}
            keyExtractor={item => item.userId}
            accessibilityLabel="List of new matches"
            accessibilityHint="Swipe left or right to see matches"
            renderItem={({ item }) => <BaseProfileCard {...item} />}
          />
        </CardHeader>
      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContainer: {
      padding: theme.spacing.md,
    },
  }),
);
