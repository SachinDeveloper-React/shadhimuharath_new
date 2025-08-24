import Toast from 'react-native-root-toast';

type ToastOptions = {
  duration?: number;
  position?: number;
};

const defaultOptions: ToastOptions = {
  duration: Toast.durations.SHORT,
  position: Toast.positions.BOTTOM,
};

export const toast = {
  show: (message: string, options: ToastOptions = {}) => {
    Toast.show(message, {
      ...defaultOptions,
      ...options,
      shadow: true,
      animation: true,
      hideOnPress: true,
      delay: 0,
    });
  },
  success: (message: string) => {
    toast.show(message); // you could customize style per type
  },
  error: (message: string) => {
    toast.show(message);
  },
};
