import { createThemedStyles } from '@app/providers';
import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { Theme } from 'types';

const SubscriptionCard = () => {
  const styles = useThemeStyles();

  return (
    <ImageBackground
      source={require('@assets/image/profilebg.png')}
      style={styles.card}
      imageStyle={styles.imageStyle}
    >
      <View>
        <Text style={styles.name}>Current Plan</Text>
        <Text style={styles.address}>Free</Text>
      </View>
    </ImageBackground>
  );
};

const useThemeStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    card: {
      height: 100,
      borderRadius: theme.spacing.md,
      overflow: 'hidden',
      padding: theme.spacing.md, // 16
      justifyContent: 'center',
      backgroundColor: theme.colors.divider, // fallback if image fails
    },
    imageStyle: {
      borderRadius: theme.spacing.md + 4,
      resizeMode: 'cover',
    },
    name: {
      fontSize: theme.typography.fontSize.xs, // 10
      fontWeight: theme.typography.fontWeight.regular,
      color: theme.colors.background, // #E8E8E8
      fontFamily: theme.typography.fontFamily,
    },
    address: {
      fontSize: theme.typography.fontSize.xxl, // 24
      fontWeight: theme.typography.fontWeight.bold,
      color: theme.colors.textInverse, // #fff
      marginTop: theme.spacing.xs, // 4
      fontFamily: theme.typography.fontFamilyBold,
    },
  }),
);

export default SubscriptionCard;
