import React from 'react';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Ionicons from '@react-native-vector-icons/ionicons';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

import CustomDrawer from './CustomDrawer';

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();



// =====================================
// COMMON STACK OPTIONS
// =====================================
const commonStackOptions = {
  headerShown: false,

  animation: 'slide_from_right',

  animationDuration: 200,

  gestureEnabled: true,
};



// =====================================
// HOME STACK
// =====================================
function HomeStack() {

  return (

    <Stack.Navigator screenOptions={commonStackOptions}>

      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
      />

      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
      />

    </Stack.Navigator>

  );
}



// =====================================
// PROFILE STACK
// =====================================
function ProfileStack() {

  return (

    <Stack.Navigator screenOptions={commonStackOptions}>

      <Stack.Screen
        name="ProfileMain"
        component={ProfileScreen}
      />

      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
      />

    </Stack.Navigator>

  );
}



// =====================================
// BOTTOM TABS
// =====================================
function BottomTabs() {

  return (

    <Tab.Navigator

      screenOptions={({ route }) => ({

        headerShown: false,

        tabBarHideOnKeyboard: true,

        lazy: true,

        freezeOnBlur: true,

        popToTopOnBlur: true,

        tabBarActiveTintColor: '#4A90E2',

        tabBarInactiveTintColor: 'gray',

        tabBarStyle: {
          height: 60,
          paddingBottom: 6,
          paddingTop: 5,
        },

        tabBarLabelStyle: {
          fontSize: 12,
        },

        tabBarIcon: ({ color, size, focused }) => {

          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },

      })}
    >

      <Tab.Screen
        name="Home"
        component={HomeStack}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileStack}
      />

    </Tab.Navigator>

  );
}



// =====================================
// DRAWER NAVIGATION
// =====================================
export default function AppNavigator() {

  return (

    <Drawer.Navigator

      drawerContent={(props) => (
        <CustomDrawer {...props} />
      )}

      screenOptions={{
        headerShown: false,

        swipeEnabled: true,

        drawerType: 'slide',

        overlayColor: 'rgba(0,0,0,0.3)',
      }}
    >

      <Drawer.Screen
        name="Main"
        component={BottomTabs}
      />

    </Drawer.Navigator>

  );
}