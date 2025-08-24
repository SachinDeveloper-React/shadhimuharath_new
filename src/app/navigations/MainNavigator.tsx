import React from 'react';
import { View } from 'react-native';
import { BottomTabParamList } from './types';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  DiscoverScreen,
  HomeScreen,
  InboxScreen,
  ProfileScreen,
} from '@features/main';
import { DrawerActions } from '@react-navigation/native';
import { navigate } from './NavigationService';
import { useTheme } from '@app/providers';
import {
  ActiveDiscoverIcon,
  ActiveHomeIcon,
  ActiveInboxIcon,
  ActiveProfileIcon,
  BarIcon,
  BookmarkIcon,
  DarkPrimaryDiscoverIcon,
  DarkPrimaryInboxIcon,
  DarkPrimaryProfileIcon,
  DeactiveDiscoverIcon,
  DeactiveHomeIcon,
  DeactiveInboxIcon,
  DeactiveProfileIcon,
  NotificationIcon,
} from '@assets/icons';

const Tab = createBottomTabNavigator<BottomTabParamList>();

const MainNavigator = () => {
  const { theme } = useTheme();
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarHideOnKeyboard: true,
        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === 'Home')
            return focused ? <ActiveHomeIcon /> : <DeactiveHomeIcon />;
          if (route.name === 'Discover')
            return focused ? <ActiveDiscoverIcon /> : <DeactiveDiscoverIcon />;
          if (route.name === 'Inbox')
            return focused ? <ActiveInboxIcon /> : <DeactiveInboxIcon />;
          if (route.name === 'Profile')
            return focused ? <ActiveProfileIcon /> : <DeactiveProfileIcon />;
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.border,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation, route }) => ({
          headerTitle: () => {
            return (
              <BarIcon
                onPress={() =>
                  navigation?.dispatch(DrawerActions.toggleDrawer())
                }
              />
            );
          },
          tabBarLabel: 'Home',
          headerTitleAllowFontScaling: true,
          headerTitleAlign: 'left',
          headerRightContainerStyle: {
            marginHorizontal: 10,
          },
          headerRight: () => {
            return (
              <View style={{ flexDirection: 'row', gap: 10, marginRight: 15 }}>
                <BookmarkIcon onPress={() => navigate('ShortList')} />
                <NotificationIcon onPress={() => navigate('Notification')} />
              </View>
            );
          },
        })}
      />

      <Tab.Screen
        name="Discover"
        component={DiscoverScreen}
        options={({ navigation, route }) => ({
          headerTitle: 'Discover',
          tabBarLabel: 'Discover',
          headerTitleAllowFontScaling: true,
          headerTitleAlign: 'left',

          headerRight: () => {
            return (
              <View style={{ flexDirection: 'row', gap: 10, marginRight: 15 }}>
                <DarkPrimaryDiscoverIcon />
              </View>
            );
          },
        })}
      />

      <Tab.Screen
        name="Inbox"
        component={InboxScreen}
        options={({ navigation, route }) => ({
          headerTitle: 'Inbox',
          tabBarLabel: 'Inbox',
          headerTitleAllowFontScaling: true,
          headerTitleAlign: 'left',

          headerRight: () => {
            return (
              <View style={{ flexDirection: 'row', gap: 10, marginRight: 15 }}>
                <DarkPrimaryInboxIcon />
              </View>
            );
          },
        })}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={({ navigation, route }) => ({
          headerTitle: 'Profile',
          tabBarLabel: 'Profile',
          headerTitleAllowFontScaling: true,
          headerTitleAlign: 'left',

          headerRight: () => {
            return (
              <View style={{ flexDirection: 'row', gap: 10, marginRight: 15 }}>
                <DarkPrimaryProfileIcon />
              </View>
            );
          },
        })}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;
