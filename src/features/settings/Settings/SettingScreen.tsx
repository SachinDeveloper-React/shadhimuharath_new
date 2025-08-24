import { navigate } from '@app/navigations';
import { CustomOptionItem } from '@features/main';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import { SETTINGS_LIST } from './constant';

const SettingsScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {SETTINGS_LIST.map(section => (
          <View key={section.id} style={styles.section}>
            {section.sublist.map(item => (
              <CustomOptionItem
                key={item.id}
                title={item.title}
                leftIcon={<item.leftIcon />}
                rightIcon={<item.rightIcon />}
                onPress={() => navigate(item.navigation as any)}
              />
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 16,
  },
  section: {
    marginBottom: 16,
    backgroundColor: '#FFF1F2',
    borderRadius: 12,
    paddingVertical: 8,
  },
});
