import { View } from 'react-native';
import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { DrawerParamList } from './types';
import MainNavigator from './MainNavigator';
import { CustomDrawer } from './components';

type Props = {};
const DrawerStack = createDrawerNavigator<DrawerParamList>();
const DrawerNavigator = (props: Props) => {
  return (
    <DrawerStack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      drawerContent={props => <CustomDrawer {...props} />}
    >
      <DrawerStack.Screen name="Main" component={MainNavigator} />
    </DrawerStack.Navigator>
  );
};

export default DrawerNavigator;
