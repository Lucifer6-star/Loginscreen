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



// ==========================================
// COMMON STACK OPTIONS
// ==========================================
const stackOptions = {
  headerShown: false,
};



// ==========================================
// REUSABLE STACK CREATOR
// ==========================================
function createStack(screens) {

  return function StackNavigator() {

    return (

      <Stack.Navigator
        screenOptions={stackOptions}
      >

        {screens.map((screen, index) => (

          <Stack.Screen
            key={index}
            name={screen.name}
            component={screen.component}
          />

        ))}

      </Stack.Navigator>

    );
  };
}



// ==========================================
// HOME STACK
// ==========================================
const HomeStack = createStack([
  {
    name: 'HomeMain',
    component: HomeScreen,
  },

  {
    name: 'Settings',
    component: SettingsScreen,
  },
]);



// ==========================================
// PROFILE STACK
// ==========================================
const ProfileStack = createStack([
  {
    name: 'ProfileMain',
    component: ProfileScreen,
  },

  {
    name: 'Settings',
    component: SettingsScreen,
  },
]);



// ==========================================
// TAB CONFIG
// ==========================================
const tabs = [
  {
    name: 'Home',
    component: HomeStack,
    icon: 'home',
  },

  {
    name: 'Profile',
    component: ProfileStack,
    icon: 'person',
  },
];



// ==========================================
// BOTTOM TABS
// ==========================================
function BottomTabs() {

  return (

    <Tab.Navigator
      screenOptions={({ route }) => {

        const currentTab = tabs.find(
          tab => tab.name === route.name
        );

        return {

          headerShown: false,

          // RESET STACK WHEN TAB CHANGES
          popToTopOnBlur: true,

          tabBarActiveTintColor: '#4A90E2',

          tabBarInactiveTintColor: 'gray',

          tabBarStyle: {
            height: 60,
            paddingBottom: 5,
          },

          tabBarIcon: ({ color, size }) => (

            <Ionicons
              name={currentTab.icon}
              size={size}
              color={color}
            />

          ),
        };
      }}
    >

      {tabs.map((tab, index) => (

        <Tab.Screen
          key={index}
          name={tab.name}
          component={tab.component}
        />

      ))}

    </Tab.Navigator>

  );
}



// ==========================================
// DRAWER
// ==========================================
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
        name="Main"
        component={BottomTabs}
      />

    </Drawer.Navigator>

  );
}