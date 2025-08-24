import React, { forwardRef } from 'react';
import {
  FlatList as RNFlatList,
  FlatListProps,
  StyleSheet,
  View,
  Text,
  ViewStyle,
  TextStyle,
} from 'react-native';

// Generic advanced FlatList component
type ExtendedFlatListProps<T> = FlatListProps<T> & {
  separatorStyle?: ViewStyle;
};

function FlatlistInner<T>(
  props: ExtendedFlatListProps<T>,
  ref: React.ForwardedRef<RNFlatList<T>>,
) {
  const {
    ListEmptyComponent = (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No data available.</Text>
      </View>
    ),
    separatorStyle,
    ItemSeparatorComponent = () => <View style={styles.separator} />,
    showsVerticalScrollIndicator = false,
    showsHorizontalScrollIndicator = false,
    ...rest
  } = props;

  return (
    <RNFlatList
      ref={ref}
      ListEmptyComponent={ListEmptyComponent}
      ItemSeparatorComponent={ItemSeparatorComponent}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      showsHorizontalScrollIndicator={showsHorizontalScrollIndicator}
      {...rest}
    />
  );
}

const Flatlist = forwardRef(FlatlistInner) as <T>(
  props: FlatListProps<T> & { ref?: React.Ref<RNFlatList<T>> },
) => React.ReactElement;

export default Flatlist;

const styles = StyleSheet.create<{
  emptyContainer: ViewStyle;
  emptyText: TextStyle;
  separator: ViewStyle;
}>({
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: '#999',
    fontSize: 16,
  },
  separator: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 16,
  },
});
