import React from 'react';
import { Alert, Image, StatusBar, StyleSheet, Text, View } from 'react-native';
import { navigate } from '@app/navigations';
import { createThemedStyles } from '@app/providers';
import { screenHeight, screenWidth, spacing } from '@config/theme';
import {
  Button,
  Carousel,
  CarouselItem,
  ScreenBackground,
} from '@shared/components';
import Logo from '../../../assets/icons/logo.svg';
import { Theme } from 'types';

const stripeCount = 6;
const stripeWidth = screenWidth / stripeCount;

const stripesData = Array.from({ length: stripeCount });

type StripesBackgroundProps = {};
const StripesBackground: React.FC<StripesBackgroundProps> = () => {
  const styles = useThemedStyles();
  return (
    <>
      <View style={styles.stripesContainer}>
        {stripesData.map((_, index) => (
          <Image
            key={index}
            source={require('@assets/image/strip.png')}
            resizeMode="cover"
            style={[
              styles.strip,
              { width: stripeWidth, height: screenHeight / 2 },
            ]}
          />
        ))}
      </View>

      <View style={styles.logoContainer}>
        <Logo width={screenWidth * 0.5} height={(screenHeight / 2) * 0.3} />
      </View>
    </>
  );
};

type OnboardingCarouselProps = {
  data: CarouselItem[];
};
const OnboardingCarousel: React.FC<OnboardingCarouselProps> = ({ data }) => {
  const styles = useThemedStyles();
  return (
    <Carousel
      data={data}
      renderItem={({ item }: { item: CarouselItem }) => (
        <View style={[styles.slide, { width: screenWidth }]}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>
      )}
      onItemChange={index => console.log('Current Index:', index)}
    />
  );
};

const GetStartedButton: React.FC = () => {
  return (
    <Button
      title="Get Started"
      onPress={() =>
        navigate('Auth', {
          screen: 'Welcome',
        })
      }
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel="Get Started button"
      accessibilityHint="Activates the Get Started action"
      importantForAccessibility="yes"
      style={{
        paddingHorizontal: spacing.md,
      }}
    />
  );
};

const OnboardingScreen: React.FC = () => {
  const styles = useThemedStyles();
  const data: CarouselItem[] = [
    {
      title: 'Find Your Perfect Life Partner with Shadi Muharath',
      subtitle:
        'A trusted matchmaking platform to connect you with like-minded individuals.',
    },
    {
      title: `Your Match, Your\nChoice !`,
      subtitle:
        'Customize your search based on interests, values, and preferences. Let us find the right match for you!',
    },
    {
      title: `Safe & Authentic\nMatchmaking`,
      subtitle:
        'We ensure a secure experience with verified profiles and real connections. Your safety is our priority!',
    },
  ];

  return (
    <ScreenBackground allow={false}>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        <StripesBackground />
        <OnboardingCarousel data={data} />
        <GetStartedButton />
      </View>
    </ScreenBackground>
  );
};

export default OnboardingScreen;

const useThemedStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      // backgroundColor: theme.colors.background,
      justifyContent: 'space-between',
      zIndex: 9999999,
    },
    stripesContainer: {
      flexDirection: 'row',
      width: '100%',
      // height: theme.dimensions.screenWidth / 2,
    },
    strip: {},
    logoContainer: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: 'center',
      alignItems: 'center',
      height: theme.dimensions.screenHeight / 2,
    },
    slide: {
      paddingHorizontal: theme.spacing.xl,
      justifyContent: 'center',
    },
    title: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginBottom: theme.spacing.sm,
    },
    subtitle: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.textSecondary,
      lineHeight: theme.typography.lineHeight.md,
    },
    linearGradient: {
      paddingLeft: theme.spacing.md,
      paddingRight: theme.spacing.md,
      borderRadius: theme.borderRadius.xl,
      marginHorizontal: theme.spacing.xl,
    },
    buttonText: {
      fontSize: theme.typography.fontSize.md,
      fontFamily: 'Gill Sans',
      textAlign: 'center',
      padding: theme.spacing.md,
      color: '#ffffff',
      backgroundColor: 'transparent',
    },
  }),
);
