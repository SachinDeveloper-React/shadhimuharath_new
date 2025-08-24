import { createThemedStyles } from '@app/providers';
import { MediaUploadIcon } from '@assets/icons';
import React from 'react';
import {
  Image,
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { Theme } from 'types';

type PhotoBoxProps = {
  index: number;
  boxStyle: {
    width: number;
    height: number;
    iconSize: number;
  };
  imageUri?: string;
  onPress: (index: number) => void;
};
const PhotoBox: React.FC<PhotoBoxProps> = ({
  index,
  boxStyle,
  imageUri,
  onPress,
}) => {
  const styles = useThemedStyles();

  return (
    <TouchableOpacity
      onPress={() => onPress(index)}
      style={[
        styles.uploadBox,
        boxStyle as StyleProp<ViewStyle>,
        !imageUri && styles.dottedBox,
      ]}
      activeOpacity={0.7}
    >
      {imageUri ? (
        <Image
          source={{ uri: imageUri }}
          style={{
            width: boxStyle.width,
            height: boxStyle.height,
            borderRadius: 8,
          }}
          resizeMode="cover"
        />
      ) : (
        <MediaUploadIcon width={boxStyle.iconSize} height={boxStyle.iconSize} />
      )}
    </TouchableOpacity>
  );
};

const useThemedStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    uploadBox: {
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#E1E1E166',
    },
    dottedBox: {
      borderWidth: 0.5,
      borderStyle: 'dotted',
      borderColor: theme.colors.primary,
    },
  }),
);

export default PhotoBox;
