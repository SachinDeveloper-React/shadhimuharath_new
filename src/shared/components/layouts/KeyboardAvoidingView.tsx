import {
  Keyboard,
  Platform,
  StyleSheet,
  TouchableWithoutFeedback,
  KeyboardAvoidingView as RNKeyboardAvoidingView,
  ViewStyle,
  View,
  Text,
} from 'react-native';
import React, { ReactNode } from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

type Props = {
  children: ReactNode;
  style?: ViewStyle;
  keyboardVerticalOffset?: number;
  scrollEnable?: boolean;
  contentContainerStyle?: ViewStyle;
};

const KeyboardAvoidingView: React.FC<Props> = ({
  children,
  style,
  keyboardVerticalOffset,
  scrollEnable,
  contentContainerStyle,
}) => {
  if (scrollEnable) {
    return (
      <KeyboardAwareScrollView
        scrollEnabled
        bottomOffset={50}
        style={styles.container}
        contentContainerStyle={contentContainerStyle}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </KeyboardAwareScrollView>
    );
  }
  return (
    <RNKeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[style, styles.container]}
      keyboardVerticalOffset={keyboardVerticalOffset}
      renderToHardwareTextureAndroid
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        {children}
      </TouchableWithoutFeedback>
    </RNKeyboardAvoidingView>
  );
};

export default KeyboardAvoidingView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
