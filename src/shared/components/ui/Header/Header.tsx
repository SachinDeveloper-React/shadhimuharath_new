import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';
import SquareBack from '@assets/icons/squareBack.svg';
interface BaseProps {
  style?: ViewStyle;
  titleStyle?: TextStyle;
}

interface HeaderSimpleProps extends BaseProps {
  rightText?: string;
  custom?: boolean;
  onRightPress?: () => void;
  rightComponent?: React.ReactNode;
}

interface HeaderNavigationProps extends BaseProps {
  title: string;
  onRightPress?: () => void;
  rightComponent?: React.ReactNode;
}

const Header = () => null;

const Simple: React.FC<HeaderSimpleProps> = ({
  rightText,
  onRightPress,
  style,
  custom = true,
  rightComponent,
}) => {
  const navigation = useNavigation();
  const styles = useThemedStyles();
  return (
    <View style={[styles.header, style]}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        {custom ? (
          <SquareBack />
        ) : (
          <Ionicons name="arrow-back" size={24} color="#333" />
        )}
      </TouchableOpacity>
      <View style={{ flex: 1 }} />
      {rightComponent ? (
        rightComponent
      ) : (
        <TouchableOpacity onPress={onRightPress}>
          <Text style={styles.rightText}>{rightText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const Navigation: React.FC<HeaderNavigationProps> = ({
  title,
  onRightPress,
  rightComponent,
  style,
  titleStyle,
}) => {
  const navigation = useNavigation();
  const styles = useThemedStyles();

  return (
    <View style={[styles.header, style]}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#333" />
      </TouchableOpacity>

      <Text style={[styles.title, titleStyle]}>{title}</Text>

      <View>
        {rightComponent ? (
          rightComponent
        ) : (
          <TouchableOpacity onPress={onRightPress}>
            <Ionicons name="ellipsis-vertical" size={20} color="#333" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

// Attach subcomponents
Header.Simple = Simple;
Header.Navigation = Navigation;

export default Header as typeof Header & {
  Simple: typeof Simple;
  Navigation: typeof Navigation;
};

const useThemedStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    header: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'transparent',
      justifyContent: 'space-between',
    },
    rightText: {
      fontSize: theme.typography.fontSize.xxl,
      color: theme.colors.textSecondary,
    },
    title: {
      flex: 1,
      textAlign: 'center',
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.semibold,
      color: '#333',
    },
  }),
);
