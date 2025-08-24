import React from 'react';
import { SetupProfileStackParamList } from './types';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  Step1,
  Step10,
  Step11,
  Step2,
  Step3,
  Step4,
  Step5,
  Step6,
  Step7,
  Step8,
  Step9,
} from '@features/profile';

type Props = {};

const Stack = createNativeStackNavigator<SetupProfileStackParamList>();
const SetupProfileNavigator = (props: Props) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Step1" component={Step1} />
      <Stack.Screen name="Step2" component={Step2} />
      <Stack.Screen name="Step3" component={Step3} />
      <Stack.Screen name="Step4" component={Step4} />
      <Stack.Screen name="Step5" component={Step5} />
      <Stack.Screen name="Step6" component={Step6} />
      <Stack.Screen name="Step7" component={Step7} />
      <Stack.Screen name="Step8" component={Step8} />
      <Stack.Screen name="Step9" component={Step9} />
      <Stack.Screen name="Step10" component={Step10} />
      <Stack.Screen name="Step11" component={Step11} />
    </Stack.Navigator>
  );
};

export default SetupProfileNavigator;
