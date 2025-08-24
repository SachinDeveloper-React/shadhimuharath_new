import { createThemedStyles } from '@app/providers';
import React, { JSX } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Theme } from 'types';

type Props = {
  title: string;
  leftIcon: JSX.Element;
  rightIcon?: JSX.Element;
  onPress?: () => void;
};

const CustomOptionItem: React.FC<Props> = ({
  title,
  leftIcon,
  rightIcon,
  onPress,
}) => {
  const styles = useThemeStyles();
  return (
    <Pressable style={styles.item} onPress={onPress}>
      <View style={styles.left}>
        {leftIcon}
        <Text style={styles.title}>{title}</Text>
      </View>
      {rightIcon}
    </Pressable>
  );
};

export default CustomOptionItem;

const useThemeStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    item: {
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    left: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
    title: {
      color: theme.colors.textProgressTiny,
      marginLeft: theme.spacing.sm / 2,
      fontSize: theme.typography.fontSize.md,
      fontWeight: theme.typography.fontWeight.medium,
      fontFamily: theme.typography.fontFamily,
    },
  }),
);
