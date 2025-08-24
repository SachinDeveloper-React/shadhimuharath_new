import { StyleSheet, View, Modal as RNModal, Pressable } from 'react-native';
import React, { FC, ReactNode } from 'react';
import { useTheme } from '@app/providers';

type Props = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
};

const Modal: FC<Props> = ({ visible, onClose, children }) => {
  const { theme } = useTheme();
  return (
    <RNModal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <Pressable style={styles.centeredView} onPress={onClose}>
        <View style={styles.modalView}>
          <View
            style={{
              width: 50,
              height: 6,
              backgroundColor: theme.colors.divider,
              borderRadius: theme.borderRadius.full,
            }}
          />
          <View style={{ paddingTop: 16 }} />
          {children}
        </View>
      </Pressable>
    </RNModal>
  );
};

export default Modal;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(128, 128, 128, 0.5)',
  },
  modalView: {
    // margin: 20,
    backgroundColor: 'white',
    borderTopStartRadius: 20,
    borderTopEndRadius: 20,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.85,
    shadowRadius: 4,
    elevation: 8,
  },
});
