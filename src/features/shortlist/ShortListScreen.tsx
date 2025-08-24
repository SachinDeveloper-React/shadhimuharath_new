import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';
import { ShortListProfileCard } from './components';
import { useShortlistStore } from '@app/stores';
import { Flatlist, ScreenBackground, Text } from '@shared/components';
import { Loader } from '@shared/feedback';

const ShortListScreen = () => {
  const styles = useThemeStyle();
  const { data, loading, loadingMore, refreshing, fetchShortlist } =
    useShortlistStore();

  const onRefresh = () => {
    fetchShortlist(true);
  };

  useEffect(() => {
    fetchShortlist(false, false);
  }, []);

  if (loading) {
    return <Loader />;
  }
  return (
    <ScreenBackground allow={false}>
      <Flatlist
        data={data}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.columnWrapper}
        keyExtractor={item => item.userId}
        renderItem={({ item }) => <ShortListProfileCard profile={item} />}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListHeaderComponent={
          <View style={{ marginVertical: 12 }}>
            <Text variant="h2" weight="bold">
              Recent Added
            </Text>
          </View>
        }
        ListFooterComponent={
          loadingMore ? (
            <View style={{ marginVertical: 12 }}>
              <ActivityIndicator size="small" />
            </View>
          ) : null
        }
      />
    </ScreenBackground>
  );
};

export default ShortListScreen;

const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    listContainer: {
      paddingHorizontal: 12,
      paddingTop: 16,
    },
    columnWrapper: {
      justifyContent: 'space-between',
      marginBottom: 16,
    },
  }),
);
