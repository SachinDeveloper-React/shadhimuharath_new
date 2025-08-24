import { createThemedStyles } from '@app/providers';
import { Text } from '@shared/components';
import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Theme } from 'types';

type MenuItem = {
  label: string;
  value: string;
};

interface ProfileMenuListProps {
  items: MenuItem[];
  onItemPress?: (item: MenuItem) => void;
}

const ProfileMenuList: React.FC<ProfileMenuListProps> = ({
  items,
  onItemPress,
}) => {
  const styles = useThemeStyle();
  return (
    <View style={styles.container}>
      {items.map(item => (
        <TouchableOpacity
          key={item.value}
          style={styles.list}
          onPress={() => onItemPress?.(item)}
        >
          <Text color="#D69892" weight="medium" size={14}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default ProfileMenuList;
const useThemeStyle = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: 'column',
      gap: theme.spacing.sm,
    },
    list: {
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      backgroundColor: 'transparent',
      borderRadius: theme.borderRadius.sm + 4,
      borderWidth: 1,
      borderColor: theme.colors.primaryLight,
    },
  }),
);
