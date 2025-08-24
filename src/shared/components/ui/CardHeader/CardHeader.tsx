import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import React, { FC, ReactNode } from 'react';
import { GradientText } from '../GradientText';
import { ChevronRightIcon } from '@assets/icons';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';

type Props = {
  titile: string;
  rightTitle: string;
  onPress?: () => void;
  children: ReactNode;
  containerStyle?: ViewStyle;
  titileStyle?: TextStyle;
};

const CardHeader: FC<Props> = ({
  rightTitle,
  titile,
  onPress,
  children,
  containerStyle,
  titileStyle,
}) => {
  const styles = useThemeStyles();
  return (
    <View style={[containerStyle, { flex: 1 }]}>
      <View style={styles.headerRow} accessibilityRole="header">
        <Text style={[styles.title, titileStyle]} accessibilityRole="header">
          {titile}
        </Text>
        {rightTitle && (
          <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            style={styles.seeAllRow}
            accessibilityRole="button"
            accessibilityLabel="See all matches"
          >
            <GradientText text={rightTitle} colors={['#FF6B6B', '#D93B65']} />
            <ChevronRightIcon />
          </TouchableOpacity>
        )}
      </View>
      {children}
    </View>
  );
};

export default CardHeader;

const useThemeStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: theme.spacing.lg,
      marginBottom: theme.spacing.md,
    },
    seeAllRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    title: {
      color: theme.colors.primaryDark,
      fontSize: theme.typography.fontSize.xl + 2,
      fontWeight: theme.typography.fontWeight.semibold,
    },
  }),
);
