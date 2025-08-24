// components/shared/SafeArea.tsx
import React from 'react';
import { View, StyleSheet, ViewProps, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props extends ViewProps {
  children?: React.ReactNode;
}

const SafeArea = ({ children, ...rest }: Props) => {
  return <View {...rest}>{children}</View>;
};

const Top = ({ children, ...rest }: Props) => {
  return (
    <SafeAreaView style={[styles.safeTop, rest.style]} {...rest}>
      {children}
    </SafeAreaView>
  );
};

const Bottom = ({ children, ...rest }: Props) => {
  return (
    <SafeAreaView
      edges={['bottom']}
      style={[styles.safeBottom, rest.style]}
      {...rest}
    >
      {children}
    </SafeAreaView>
  );
};

// Attach as static properties
SafeArea.Top = Top;
SafeArea.Bottom = Bottom;

export default SafeArea as typeof SafeArea & {
  Top: typeof Top;
  Bottom: typeof Bottom;
};

const styles = StyleSheet.create({
  safeTop: {
    backgroundColor: 'transparent',
  },
  safeBottom: {
    backgroundColor: 'transparent',
  },
});
