import { Text, View, StyleSheet, TextStyle } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';
import { createThemedStyles } from '@app/providers';
import { Theme } from 'types';

type Props = {
  text: string;
  colors: string[];
  textStyle?: TextStyle;
};
const GradientText = ({ text, colors, textStyle }: Props) => {
  const styles = useThemeStyles();
  return (
    <MaskedView
      maskElement={<Text style={[styles.gradientText, textStyle]}>{text}</Text>}
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        <Text style={[styles.gradientText, textStyle, { opacity: 0 }]}>
          {text}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
};

const useThemeStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    title: {
      color: theme.colors.primaryDark,
      fontSize: theme.typography.fontSize.xl + 2,
      fontWeight: theme.typography.fontWeight.semibold,
    },
    gradientText: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.regular,
    },
  }),
);

export default GradientText;
