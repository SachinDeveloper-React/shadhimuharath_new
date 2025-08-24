import React from 'react';
import { RootStackParamList } from './types';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthNavigator from './AuthNavigator';
import SetupProfileNavigator from './SetupProfileNavigator';
import SplashScreen from '@features/SplashScreen';
import DrawerNavigator from './DrawerNavigator';
import { useAuthStore } from '@app/stores';
import { ShortListScreen } from '@features/shortlist';
import { ActiveDiscoverIcon } from '@assets/icons';
import {
  FaqScreen,
  SettingScreen,
  SubscriptionScreen,
} from '@features/settings';
import {
  EditPersonalInfoScreen,
  EditProfessionalInfoScreen,
  EditReligionInfoScreen,
  EmailOtpVerificationScreen,
  PersonalProfileScreen,
  PublicProfileScreen,
} from '@features/profile';

type Props = {};

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AppNavigator = (props: Props) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const profileComplete = useAuthStore(state => state.profileComplete);
  return (
    <RootStack.Navigator
      screenOptions={({ route, navigation }) => ({
        headerShown: [
          'ShortList',
          'Faq',
          'Subscription',
          'Setting',
          'PersonalProfile',
        ].includes(route.name)
          ? true
          : false,
        headerBackButtonDisplayMode: 'minimal',
      })}
    >
      <RootStack.Screen name="SplashScreen" component={SplashScreen} />
      {!isAuthenticated && !profileComplete ? (
        <RootStack.Screen name="Auth" component={AuthNavigator} />
      ) : isAuthenticated && !profileComplete ? (
        <RootStack.Screen
          name="SetupProfile"
          component={SetupProfileNavigator}
        />
      ) : (
        <RootStack.Group>
          <RootStack.Screen name="Drawer" component={DrawerNavigator} />
          <RootStack.Screen
            name="ShortList"
            component={ShortListScreen}
            options={() => ({
              headerTitle: 'Shortlist',
              headerRight: () => {
                return <ActiveDiscoverIcon />;
              },
            })}
          />
          <RootStack.Screen
            name="Faq"
            component={FaqScreen}
            options={() => ({
              headerTitle: 'Faq',
            })}
          />
          <RootStack.Screen
            name="Subscription"
            component={SubscriptionScreen}
            options={() => ({
              headerTitle: 'Subscription',
            })}
          />
          <RootStack.Screen
            name="Setting"
            component={SettingScreen}
            options={() => ({
              headerTitle: 'Settings',
            })}
          />
          <RootStack.Screen
            name="PublicProfile"
            component={PublicProfileScreen}
          />
          <RootStack.Screen
            name="PersonalProfile"
            component={PersonalProfileScreen}
            options={() => ({
              headerTitle: 'Edit Profile',
            })}
          />
          <RootStack.Screen
            name="EditPersonalInfo"
            component={EditPersonalInfoScreen}
            options={() => ({
              headerTitle: 'Edit Profile',
            })}
          />
          <RootStack.Screen
            name="EmailOtpVerificationScreen"
            component={EmailOtpVerificationScreen}
          />
          <RootStack.Screen
            name="EditProfessionalInfo"
            component={EditProfessionalInfoScreen}
            options={() => ({
              headerTitle: 'Edit Profile',
            })}
          />
          <RootStack.Screen
            name="EditReligionInfo"
            component={EditReligionInfoScreen}
            options={() => ({
              headerTitle: 'Edit Profile',
            })}
          />
        </RootStack.Group>
      )}
    </RootStack.Navigator>
  );
};

export default AppNavigator;
