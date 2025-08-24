import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import useSWR from 'swr';
import { getUserPersonalInfoById } from '@services/logic';
import { convertDateToDec25_2035 } from '@utils/formattedDate';

type Props = {
  userId: string;
};

const PersonalInfo = (props: Props) => {
  const { data, error, isLoading } = useSWR(
    ['userPersonalInfo', props.userId],
    () => getUserPersonalInfoById(props.userId),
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
    { label: 'Name', value: info.fullName },
    { label: 'Date of Birth', value: convertDateToDec25_2035(info.dob) },
    { label: 'Gender', value: info.gender },
    { label: 'Country', value: info.country },
    { label: 'State', value: info.state },
    { label: 'City', value: info.city },
    { label: 'District', value: info.district },
    { label: 'Block', value: info.block },
    { label: 'Marital Status', value: info.martialStatus },
    { label: 'Height', value: info.height },
    { label: 'Diet', value: info.diet },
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

export default PersonalInfo;

const styles = StyleSheet.create({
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
  columnWrapper: {
    gap: 16,
    marginBottom: 16,
    alignSelf: 'center',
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
});
