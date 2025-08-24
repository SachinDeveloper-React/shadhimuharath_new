// components/ActionIcon.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface ActionIconProps {
  icon: React.ReactNode;
  size?: number;
  gradientColors?: string[]; // if gradient is needed
}

const ActionIcon: React.FC<ActionIconProps> = ({
  icon,
  size = 55,
  gradientColors,
}) => {
  const content = (
    <View
      style={[
        styles.iconWrapper,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      {icon}
    </View>
  );

  if (gradientColors && gradientColors.length > 0) {
    return (
      <LinearGradient
        colors={gradientColors}
        start={{ x: 1, y: 0 }}
        end={{ x: 0, y: 0 }}
        style={[
          styles.iconWrapper,
          { width: size, height: size, borderRadius: size / 2 },
        ]}
      >
        {icon}
      </LinearGradient>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  iconWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
});

export default ActionIcon;
