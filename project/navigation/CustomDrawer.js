import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';

import { auth, db } from '../../firebaseConfig';

import {
  doc,
  getDoc,
} from 'firebase/firestore';

import {
  signOut,
} from 'firebase/auth';

export default function CustomDrawer({
  navigation,
}) {

  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userImage, setUserImage] = useState('');



  useEffect(() => {

    const fetchUserData = async () => {

      try {

        const currentUser = auth.currentUser;

        if (currentUser) {

          const userRef = doc(
            db,
            'users',
            currentUser.uid
          );

          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {

            const userData = userSnap.data();

            setUserName(userData.name || '');

            setUserEmail(userData.email || '');

            setUserImage(
              userData.image ||
              'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
            );

          }

        }

      } catch (error) {

        console.log(error);

      }

    };

    fetchUserData();

  }, []);




  const handleNavigation = (screen) => {

    navigation.closeDrawer();

    setTimeout(() => {

      navigation.navigate('Main', {
        screen,
      });

    }, 150);

  };




  const handleSettings = () => {

    navigation.closeDrawer();

    setTimeout(() => {

      navigation.navigate('Main', {
        screen: 'Home',
        params: {
          screen: 'Settings',
        },
      });

    }, 150);

  };




  const handleLogout = async () => {

    try {

      await signOut(auth);

      navigation.replace('Login');

    } catch (error) {

      console.log(error);

    }

  };




  return (

    <View style={styles.container}>


      {/* USER CARD */}
      <View style={styles.userSection}>

        <Image
          source={{
            uri:
              userImage ||
              'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
          }}
          style={styles.avatar}
        />

        <View style={styles.userInfo}>

          <Text style={styles.title}>
            {userName || 'User'}
          </Text>

          <Text style={styles.email}>
            {userEmail}
          </Text>

        </View>

      </View>





      {/* HOME */}
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => handleNavigation('Home')}
      >

        <Ionicons
          name="home-outline"
          size={22}
          color="#333"
        />

        <Text style={styles.text}>
          Home
        </Text>

      </TouchableOpacity>





      {/* PROFILE */}
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => handleNavigation('Profile')}
      >

        <Ionicons
          name="person-outline"
          size={22}
          color="#333"
        />

        <Text style={styles.text}>
          Profile
        </Text>

      </TouchableOpacity>





      {/* SETTINGS */}
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={handleSettings}
      >

        <Ionicons
          name="settings-outline"
          size={22}
          color="#333"
        />

        <Text style={styles.text}>
          Settings
        </Text>

      </TouchableOpacity>





      {/* LOGOUT */}
      <TouchableOpacity
        style={[styles.button, styles.logout]}
        activeOpacity={0.8}
        onPress={handleLogout}
      >

        <Ionicons
          name="log-out-outline"
          size={22}
          color="#fff"
        />

        <Text style={styles.logoutText}>
          Logout
        </Text>

      </TouchableOpacity>

    </View>

  );

}






const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    paddingHorizontal: 20,
    paddingTop: 40,
  },



  userSection: {
    backgroundColor: '#7876AA',
    borderRadius: 22,
    padding: 18,
    marginBottom: 35,

    flexDirection: 'row',
    alignItems: 'center',

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.15,
    shadowRadius: 6,

    elevation: 8,
  },



  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: '#fff',
  },



  userInfo: {
    marginLeft: 15,
    flex: 1,
  },



  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },



  email: {
    fontSize: 13,
    color: '#E5E5E5',
    marginTop: 4,
  },



  button: {
    backgroundColor: '#fff',

    paddingVertical: 16,
    paddingHorizontal: 18,

    borderRadius: 18,

    marginBottom: 18,

    flexDirection: 'row',
    alignItems: 'center',

    shadowColor: '#000',

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,
    shadowRadius: 4,

    elevation: 4,
  },



  text: {
    color: '#222',

    fontSize: 17,

    fontWeight: '600',

    marginLeft: 15,
  },



  logout: {
    backgroundColor: '#FF4B5C',

    marginTop: 25,
  },



  logoutText: {
    color: '#fff',

    fontSize: 17,

    fontWeight: '600',

    marginLeft: 15,
  },

});