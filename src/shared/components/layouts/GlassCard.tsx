import { BlurView } from '@react-native-community/blur';
import { FC, ReactNode } from 'react';

import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

type Props = {
  children: ReactNode;
  gradientColors?: string[];
};

const GlassCard: FC<Props> = ({
  children,
  gradientColors = [
    'rgba(0,0,0,.1)',
    'rgba(0,0,0,0.15)',
    'rgba(0,0,0,0.2)',
    'rgba(0,0,0,0.25)',
    'rgba(0,0,0,0.3)',
    'rgba(0,0,0,0.35)',
    'rgba(0,0,0,0.4)',
  ],
}) => {
  return (
    <View style={styles.container}>
      <BlurView
        style={StyleSheet.absoluteFill}
        blurType="light"
        blurAmount={0}
        reducedTransparencyFallbackColor="rgba(54, 67, 92, 0.5)"
      />

      <LinearGradient
        colors={gradientColors}
        style={styles.topFade}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />
      <View style={styles.content}>{children}</View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  topFade: {
    ...StyleSheet.absoluteFillObject,
    bottom: 0,
  },
  content: {
    zIndex: 1,
  },
});

export default GlassCard;
