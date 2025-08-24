import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, { FC, useEffect, useRef, useState } from 'react';
import ArrowDown from '@assets/icons/arrowDown.svg';
import { Text } from '@shared/components';
import { TextVariant } from 'types';

interface DropdownMenuProps {
  title: string;
  visible: boolean;
  handleClose: () => void;
  handleOpen: () => void;
  children?: React.ReactNode;
  rightIcon?: React.ReactNode;
  value: string;
  titleVariant?: TextVariant;
}

const Dropdown: FC<DropdownMenuProps> = ({
  title,
  children,
  handleClose,
  handleOpen,
  visible,
  value,
  rightIcon,
  titleVariant = 'h2',
}) => {
  const triggerRef = useRef<View>(null);
  const [position, setPosition] = useState({ x: 0, y: 0, width: 0 });
  const [contentWidth, setContentWidth] = useState<number | undefined>(
    undefined,
  );

  useEffect(() => {
    if (triggerRef.current && visible) {
      triggerRef.current.measure((fx, fy, width, height, px, py) => {
        setPosition({
          x: px,
          y: Platform.OS === 'ios' ? py + height : py + height / 2,
          width,
        });
      });
    }
  }, [visible]);

  return (
    <View style={{ gap: 16 }}>
      <Text variant={titleVariant} color="#620B00" weight="medium">
        {title}
      </Text>
      <TouchableOpacity onPress={handleOpen}>
        <View style={styles.dropdown} ref={triggerRef}>
          <Text
            color="#838383"
            variant="caption"
            style={{ textTransform: 'capitalize' }}
          >
            {value}
          </Text>
          {rightIcon || <ArrowDown />}
        </View>
      </TouchableOpacity>

      {visible && (
        <Modal
          transparent
          animationType="fade"
          visible={visible}
          onRequestClose={handleClose}
        >
          <TouchableWithoutFeedback onPress={handleClose}>
            <View style={styles.modalOverlay}>
              <View
                style={[
                  styles.menu,
                  {
                    top: position.y,
                    left: position.x,
                    width: position.width,
                  },
                ]}
              >
                <ScrollView
                  style={{ maxHeight: 200 }}
                  onLayout={e => {
                    const measuredWidth = e.nativeEvent.layout.width;
                    if (!contentWidth || measuredWidth > contentWidth) {
                      setContentWidth(measuredWidth);
                    }
                  }}
                >
                  {children}
                </ScrollView>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      )}
    </View>
  );
};

export default Dropdown;

const styles = StyleSheet.create({
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BBBBBB',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  menu: {
    position: 'absolute',
    backgroundColor: 'white',
    borderRadius: 5,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
});
