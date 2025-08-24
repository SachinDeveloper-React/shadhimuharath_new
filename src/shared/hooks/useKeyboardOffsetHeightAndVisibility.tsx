import { useEffect, useState } from 'react';
import { Keyboard, Platform, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function useKeyboardOffsetHeight() {
  const [keyboardOffsetHeight, setKeyboardOffsetHeight] = useState(0);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  const keyboardOffsetHeightDigit =
    Platform.OS === 'android'
      ? keyboardVisible
        ? StatusBar?.currentHeight || 0
        : 0
      : useSafeAreaInsets().top + 10;

  useEffect(() => {
    const keyboardWillAndroidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      e => {
        setKeyboardOffsetHeight(e.endCoordinates.height);
        setKeyboardVisible(true);
      },
    );

    const keyboardWillAndroidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      e => {
        setKeyboardOffsetHeight(0);
        setKeyboardVisible(false);
      },
    );

    const keyboardWillShowListener = Keyboard.addListener(
      'keyboardWillShow',
      e => {
        setKeyboardOffsetHeight(e.endCoordinates.height);
        setKeyboardVisible(true);
      },
    );

    const keyboardWillHideListener = Keyboard.addListener(
      'keyboardWillHide',
      e => {
        setKeyboardOffsetHeight(e.endCoordinates.height);
        setKeyboardVisible(false);
      },
    );

    return () => {
      keyboardWillAndroidHideListener.remove();
      keyboardWillAndroidShowListener.remove();
      keyboardWillHideListener.remove();
      keyboardWillShowListener.remove();
    };
  }, []);

  return { keyboardOffsetHeight, keyboardVisible, keyboardOffsetHeightDigit };
}
