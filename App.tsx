import React from 'react';
import { AppNavigationContainer } from '@app/navigations';
import { AppProvider } from '@app/providers';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ErrorBoundary } from '@shared/feedback';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { RootSiblingParent } from 'react-native-root-siblings';
type Props = {};

const App = (props: Props) => {
  return (
    <ErrorBoundary>
      <SafeAreaProvider>
        <KeyboardProvider
          statusBarTranslucent
          navigationBarTranslucent
          preserveEdgeToEdge={true}
        >
          <RootSiblingParent>
            <AppProvider>
              <AppNavigationContainer />
            </AppProvider>
          </RootSiblingParent>
        </KeyboardProvider>
      </SafeAreaProvider>
    </ErrorBoundary>
  );
};

export default App;
