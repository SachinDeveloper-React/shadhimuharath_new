import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import useSWR from 'swr';
import { getUserReligionInfoById } from '@services/logic';
import { createThemedStyles } from '@app/providers';

type Props = {
  userId: string;
};

const ReligionInfo = (props: Props) => {
  const styles = useThemeStyle();
  const { data, error, isLoading } = useSWR(
    ['userRelogionInfo', props.userId],
    () => getUserReligionInfoById(props.userId),
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="small" color="#70302B" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Failed to load personal information.</Text>
      </View>
    );
  }

  const info = data?.data?.data || {};

  const fields = [
    { label: 'Religion', value: info.religion },
    { label: 'Community', value: info.community },
    { label: 'Sub-community', value: info.subcommunity },
    { label: 'Caste No Bar', value: info.casteNoBar ? 'Yes' : 'No' },
  ];
  return (
    <View style={styles.infoCard}>
      {fields.map(
        (field, index) =>
          field.value && (
            <View key={index} style={styles.row}>
              <View style={styles.rowLeft}>
                <Text style={styles.label}>{field.label}</Text>
              </View>
              <Text style={styles.separator}>-</Text>
              <Text style={styles.value}>{field.value}</Text>
            </View>
          ),
      )}
    </View>
  );
};

export default ReligionInfo;

const useThemeStyle = createThemedStyles(() =>
  StyleSheet.create({
    infoCard: {
      backgroundColor: '#FFF1F2',
      padding: 16,
      marginVertical: 16,
      borderRadius: 16,
    },
    row: {
      flexDirection: 'row',
      marginVertical: 6,
      alignItems: 'center',
    },
    rowLeft: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
    },
    separator: {
      marginHorizontal: 10,
      color: '#70302B',
      fontWeight: '400',
      fontSize: 16,
    },
    label: {
      color: '#70302B',
      fontWeight: '400',
      fontSize: 16,
    },
    value: {
      flex: 1,
      color: '#C1645C',
      fontSize: 16,
      fontWeight: '400',
    },
    center: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 20,
    },
    error: {
      color: 'red',
      fontSize: 14,
    },
  }),
);
