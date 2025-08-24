import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  BaseProfileCard,
  CardHeader,
  Flatlist,
  SwipeableCard,
  SwipeableCardRef,
} from '@shared/components';
import { useSharedValue } from 'react-native-reanimated';
import { useMatchStore } from '@app/stores';
import { createThemedStyles, useTheme } from '@app/providers';
import { NegativeIcon, PositiveIcon, SearchIcon } from '@assets/icons';
import { navigate } from '@app/navigations';

type Props = {};
const MAX_VISIBLE_CARDS = 3;

const DiscoverScreen = (props: Props) => {
  const { theme } = useTheme();
  const styles = useThemeStyle();
  const { matches, loading, refreshing, error, fetchMatches, refreshMatches } =
    useMatchStore();
  const [newData, setNewData] = useState([...matches]);
  const cardRef = useRef<SwipeableCardRef>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const animatedValue = useSharedValue(0);
  const visibleMatches = useMemo(() => {
    return matches.slice(currentIndex, currentIndex + MAX_VISIBLE_CARDS + 1);
  }, [matches, currentIndex]);

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  // Swipe Left
  const handleSwipeLeft = useCallback(() => {
    cardRef?.current?.swipeLeft();
  }, []);

  // Swipe Right
  const handleSwipeRight = useCallback(() => {
    cardRef?.current?.swipeRight();
  }, []);

  // Retry button handler
  const handleRetry = useCallback(() => {
    fetchMatches();
  }, [fetchMatches]);
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
        <Text>Loading matches...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 16,
        }}
      >
        <Text style={{ fontSize: 16, color: 'red', marginBottom: 12 }}>
          {error}
        </Text>
        <TouchableOpacity
          onPress={handleRetry}
          style={{
            backgroundColor: 'blue',
            paddingVertical: 10,
            paddingHorizontal: 20,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: 'white' }}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => {
            setCurrentIndex(0);
            refreshMatches();
          }}
        />
      }
    >
      <TouchableOpacity
        style={styles.searchFilterRow}
        onPress={() => navigate('SearchScreen')}
      >
        <View style={styles.searchInput}>
          <SearchIcon width={18} height={18} />
          <Text
            style={[
              styles.input,
              {
                color: '#888',
              },
            ]}
          >
            Search
          </Text>
        </View>
      </TouchableOpacity>

      {currentIndex >= matches.length ? (
        <>
          <View style={{ alignItems: 'center', marginTop: 60 }}>
            <Text style={{ fontSize: 18, color: '#888' }}>No more matches</Text>
          </View>
        </>
      ) : (
        <>
          <View>
            {matches.map((item, index) => {
              if (
                index > currentIndex + MAX_VISIBLE_CARDS ||
                index < currentIndex
              ) {
                return null;
              }
              return (
                <SwipeableCard
                  key={index}
                  ref={index === currentIndex ? cardRef : undefined}
                  newData={newData}
                  setNewData={setNewData}
                  maxVisibleItems={MAX_VISIBLE_CARDS}
                  item={item}
                  index={index}
                  dataLength={newData.length}
                  animatedValue={animatedValue}
                  currentIndex={currentIndex}
                  setCurrentIndex={setCurrentIndex}
                />
              );
            })}
          </View>

          <View
            style={{
              marginTop: theme.dimensions.screenHeight * 0.5 + 30 + 20,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-around',
            }}
          >
            <NegativeIcon onPress={handleSwipeLeft} />
            <PositiveIcon onPress={handleSwipeRight} />
          </View>
        </>
      )}

      {/* <CardHeader
        titile={'Matches'}
        rightTitile={'See All'}
        containerStyle={{ margin: 16 }}
      >
        <Flatlist
          horizontal
          data={[...matches].reverse()}
          keyExtractor={item => item.userId}
          accessibilityLabel="List of new matches"
          accessibilityHint="Swipe left or right to see matches"
          renderItem={({ item }) => <BaseProfileCard {...item} />}
        />
      </CardHeader> */}
    </ScrollView>
  );
};

export default DiscoverScreen;

const useThemeStyle = createThemedStyles(() =>
  StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
      backgroundColor: '#fff',
    },
    searchFilterRow: {
      marginTop: 26,
      marginHorizontal: 16,
    },
    searchInput: {
      flex: 1,
      flexDirection: 'row',
      backgroundColor: '#fff',
      borderRadius: 30,
      paddingHorizontal: 12,
      paddingVertical: 10,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#D69892',
    },
    input: {
      marginLeft: 8,
      flex: 1,
      fontSize: 14,
      color: '#333',
    },
  }),
);
