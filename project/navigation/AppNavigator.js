import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { createDrawerNavigator } from '@react-navigation/drawer';

import Ionicons from '@react-native-vector-icons/ionicons';

import HomeScreen from '../screens/HomeScreen';

import ProfileScreen from '../screens/ProfileScreen';

import CustomDrawer from './CustomDrawer';

const Tab = createBottomTabNavigator();

const Drawer = createDrawerNavigator();


// Bottom Tabs
function BottomTabs() {

  return (

    <Tab.Navigator

      screenOptions={({ route }) => ({

        headerShown: false,

        tabBarIcon: ({ color, size }) => {

          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
          }

          else if (route.name === 'Profile') {
            iconName = 'person';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },

        tabBarActiveTintColor: '#4A90E2',

        tabBarInactiveTintColor: 'gray',

      })}
    >

      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />

    </Tab.Navigator>

  );
}


// Drawer Navigator
export default function AppNavigator() {

  return (

    <Drawer.Navigator

      drawerContent={(props) => (
        <CustomDrawer {...props} />
      )}

      screenOptions={{
        headerShown: false,
      }}
    >

      <Drawer.Screen
        name="BottomTabs"
        component={BottomTabs}
      />

    </Drawer.Navigator>

  );
}