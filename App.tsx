import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainScreen from './src/features/auth/MainScreen';
import ScreenLogin from './src/features/auth/ScreenLogin';
import SignupScreen from './src/features/auth/SignupScreen';
import SplashScreen from './src/features/auth/SplashScreen';
import CreateProfile from './src/features/auth/CreateProfile';
import ForgotPass from './/src/features/auth/ForgotPass'
import UpdatePasswordScreen from './src/features/auth/UpdatePasswordScreen';
import DrawerNavigator from './src/features/TabNavigtions/DrawerNavigator';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Main" component={MainScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={ScreenLogin} options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CreateProfile" component={CreateProfile} options={{ headerShown: false }} />
        <Stack.Screen name="Forgot" component={ForgotPass} options={{ headerShown: false }} />
        <Stack.Screen
          name="Drawer"
          component={DrawerNavigator}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="UpdatePassword" component={UpdatePasswordScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}