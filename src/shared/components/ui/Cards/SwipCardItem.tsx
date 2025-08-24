import { MatchUser } from '@app/stores';
import { LocationIcon } from '@assets/icons';
import React from 'react';
import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  View,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const SwipCardItem: React.FC<MatchUser> = ({
  fullName,
  age,
  height,
  location,
  profileImage,
}) => {
  return (
    <View accessibilityHint="card">
      <ImageBackground
        source={{ uri: profileImage }}
        style={styles.card}
        imageStyle={styles.image}
      >
        <View style={styles.overlayWrapper}>
          <LinearGradient
            colors={['rgba(255,255,255,0.01)', 'rgba(0,0,0,0.4)']}
            style={styles.blurContainer}
          >
            <OverlayContent
              userId={''}
              {...{ fullName, age, height, location, profileImage }}
            />
          </LinearGradient>
        </View>
      </ImageBackground>
    </View>
  );
};

const OverlayContent = ({
  fullName,
  age,
  height,
  location,
  profileImage,
}: Omit<MatchUser, ''>) => (
  <View style={{ padding: 16 }}>
    <Text style={styles.name}>{fullName}</Text>
    <View style={styles.row}>
      <Text style={styles.details}>{age} yr,</Text>
      <Text style={styles.details}>{height}</Text>
    </View>
    <View style={styles.row}>
      <LocationIcon />
      <Text style={styles.details} numberOfLines={2}>
        {location}
      </Text>
    </View>
  </View>
);

const CARD_WIDTH = Dimensions.get('window').width;
const CARD_Height = Dimensions.get('window').height * 0.5;

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH - 32,
    height: CARD_Height,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    borderRadius: 16,
  },
  overlayWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  blurContainer: {
    // borderTopLeftRadius: 16,
    // borderTopRightRadius: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'capitalize',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  details: {
    fontSize: 14,
    fontWeight: '400',
    color: '#f0f0f0',
    textTransform: 'capitalize',
  },
});

export default SwipCardItem;
