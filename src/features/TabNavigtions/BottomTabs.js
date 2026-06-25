import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

import HomeScreen from '../auth/HomeScreen';
import ProfileScreen from '../auth/ProfileScreen';
import SettingsScreen from '../auth/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,

        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#A0A0A0',

        tabBarStyle: {
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
          backgroundColor: '#fff',
          borderTopWidth: 0,
          elevation: 20,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },

        tabBarIcon: ({focused, color}) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = focused
                ? 'home-variant'
                : 'home-variant-outline';
              break;

            case 'Profile':
              iconName = focused
                ? 'account-circle'
                : 'account-circle-outline';
              break;

            case 'Settings':
              iconName = focused
                ? 'cog'
                : 'cog-outline';
              break;
          }

          return (
            <MaterialCommunityIcons
              name={iconName}
              size={30}
              color={color}
            />
          );
        },
      })}>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />

      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
      />
    </Tab.Navigator>
  );
}