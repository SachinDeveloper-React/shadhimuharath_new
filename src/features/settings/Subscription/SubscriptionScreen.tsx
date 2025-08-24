import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { navigate } from '@app/navigations';
import { Button } from '@shared/components';
import { GlodSubscriptionIcon, SilverSubscriptionIcon } from '@assets/icons';
import { createThemedStyles, useTheme } from '@app/providers';
import { Theme } from 'types';
import { SubscriptionCard } from './components';

const SUBSCRIPTIONS = [
  {
    id: 1,
    title: 'Silver',
    data: {
      icon: SilverSubscriptionIcon,
      title: 'Silver Membership',
      header: 'Silver (6 Months) - ₹1499',
      description:
        'Unlock endless possibilities with our Silver Matrimonial Subscription Plan. Ideal for singles looking to connect with potential partners!',
      list: [
        'Professional Info and Image Gallery',
        'Chat Enabled',
        'Interest Sending',
        'Personalized Matchmaking',
      ],
    },
  },
  {
    id: 2,
    title: 'Gold',
    data: {
      icon: GlodSubscriptionIcon,
      title: 'Gold Membership',
      header: 'Gold (8 Months) - ₹1999',
      description:
        'Enjoy premium features with our Gold Matrimonial Subscription Plan, including more personalized support and visibility.',
      list: [
        'Professional Info and Image Gallery',
        'Chat Enabled',
        'Interest Sending',
        'Personalized Matchmaking',
        'WhatsApp Support to Customer',
        'Profile Tagged',
        'Email Alert',
        'SMS Alert',
      ],
    },
  },
];

const SubscriptionScreen = () => {
  const styles = useThemedStyles();
  const { theme } = useTheme();
  const scrollRef = useRef<ScrollView>(null);
  const [activeTab, setActiveTab] = useState(0);
  const emailVerified = true;

  const onTabPress = (index: number) => {
    setActiveTab(index);
    scrollRef.current?.scrollTo({
      x: theme.dimensions.screenWidth * index,
      animated: true,
    });
  };

  const onScroll = (event: any) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / theme.dimensions.screenWidth,
    );
    setActiveTab(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.cardWrapper}>
          <SubscriptionCard />
        </View>

        <View style={styles.tabRow}>
          {SUBSCRIPTIONS.map((item, index) => {
            const isActive = activeTab === index;
            return (
              <TouchableOpacity
                key={item.id}
                onPress={() => onTabPress(index)}
                style={styles.tabItemWrapper}
              >
                {isActive ? (
                  <LinearGradient
                    colors={[theme.colors.primary, theme.colors.secondary]}
                    style={styles.activeTab}
                  >
                    <Text style={styles.activeTabText}>{item.title}</Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.inactiveTab}>
                    <Text style={styles.inactiveTabText}>{item.title}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <ScrollView
          ref={scrollRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onScroll}
        >
          {SUBSCRIPTIONS.map(item => (
            <View key={item.id} style={styles.subscriptionCard}>
              <View style={{ flex: 1 }}>
                <View style={styles.planHeader}>
                  <item.data.icon />
                  <Text style={styles.planTitle}>
                    {item.data.title.toUpperCase()}
                  </Text>
                </View>

                <Text style={styles.planSubtitle}>
                  {item.data.header.toUpperCase()}
                </Text>
                <Text style={styles.planDescription}>
                  {item.data.description}
                </Text>

                {item.data.list.map((benefit, idx) => (
                  <View key={idx} style={styles.benefitRow}>
                    <Icon name="check" size={20} color={theme.colors.success} />
                    <Text style={styles.benefitText}>{benefit}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.buttonWrapper}>
                <Button
                  title="Unlock Features"
                  style={{ width: '100%' }}
                  onPress={() =>
                    emailVerified
                      ? navigate('PaymentMethod')
                      : navigate('ProfileInfo')
                  }
                />
              </View>
            </View>
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
};

export default SubscriptionScreen;

const useThemedStyles = createThemedStyles((theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    cardWrapper: {
      padding: theme.spacing.md,
    },
    tabRow: {
      flexDirection: 'row',
      paddingHorizontal: theme.spacing.md,
      gap: theme.spacing.sm,
    },
    tabItemWrapper: {
      borderRadius: theme.spacing.sm,
      overflow: 'hidden',
      width: theme.dimensions.screenWidth / 4 - 8,
    },
    activeTab: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.spacing.sm,
    },
    inactiveTab: {
      paddingVertical: theme.spacing.lg,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.spacing.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    activeTabText: {
      color: theme.colors.textInverse,
      fontWeight: theme.typography.fontWeight.medium,
      fontSize: theme.typography.fontSize.sm,
      fontFamily: theme.typography.fontFamily,
      paddingVertical: theme.spacing.lg + 1,
      textAlign: 'center',
    },
    inactiveTabText: {
      color: theme.colors.textSecondary,
      fontWeight: theme.typography.fontWeight.medium,
      fontSize: theme.typography.fontSize.sm,
      fontFamily: theme.typography.fontFamily,
    },
    subscriptionCard: {
      width: theme.dimensions.screenWidth - theme.spacing.xl * 1.5,
      padding: theme.spacing.lg,
      margin: theme.spacing.lg,
      overflow: 'hidden',
      borderColor: 'rgba(251, 55, 72, 0.1)',
      borderRadius: theme.spacing.md,
      // backgroundColor: theme.colors.cardBackground,
      backgroundColor: 'rgba(251, 55, 72, 0.1)',
    },
    planHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
    },
    planTitle: {
      fontSize: theme.typography.fontSize.xl,
      fontWeight: theme.typography.fontWeight.semibold,
      color: theme.colors.textPrimary,
      fontFamily: theme.typography.fontFamily,
    },
    planSubtitle: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: theme.typography.fontWeight.bold,
      marginBottom: theme.spacing.sm,
      color: theme.colors.textPrimary,
      fontFamily: theme.typography.fontFamilyBold,
    },
    planDescription: {
      fontSize: theme.typography.fontSize.sm,
      fontWeight: theme.typography.fontWeight.regular,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.md,
      fontFamily: theme.typography.fontFamily,
    },
    benefitRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: theme.spacing.xs,
    },
    benefitText: {
      marginLeft: theme.spacing.sm,
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.textPrimary,
      fontWeight: theme.typography.fontWeight.regular,
      fontFamily: theme.typography.fontFamily,
    },
    buttonWrapper: {
      marginTop: theme.spacing.lg,
    },
  }),
);
