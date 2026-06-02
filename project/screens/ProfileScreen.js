import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import {
  SafeAreaView,
} from 'react-native-safe-area-context';

import Ionicons from '@react-native-vector-icons/ionicons';

import { auth, db } from '../../firebaseConfig';

import {
  doc,
  getDoc,
} from 'firebase/firestore';

export default function ProfileScreen({ navigation }) {

  const [userData, setUserData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchUserData = async () => {

      try {

        const user = auth.currentUser;

        if (user) {

          const docRef = doc(db, 'users', user.uid);

          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {

            setUserData(docSnap.data());

          }
        }

      } catch (error) {

        console.log('Error fetching user data:', error);

      } finally {

        setLoading(false);

      }
    };

    fetchUserData();

  }, []);

  if (loading) {

    return (

      <View style={styles.loaderContainer}>

        <ActivityIndicator
          size="large"
          color="#4A90E2"
        />

      </View>
    );
  }

  return (

    <SafeAreaView
  style={styles.container}
  edges={['left', 'right', 'bottom']}
>

      
      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack('Home')}
        >

          <Ionicons
            name="arrow-back"
            size={24}
            color="#fff"
          />

        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Profile
        </Text>

      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

       
        <View style={styles.imageContainer}>

          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
            }}
            style={styles.profileImage}
          />

        </View>

        
        <Text style={styles.userName}>
          {userData.name || 'User'}
        </Text>

        <Text style={styles.userEmail}>
          {userData.email || auth.currentUser?.email}
        </Text>

        
        <View style={styles.card}>

          <ProfileItem
            icon="person-outline"
            label="Full Name"
            value={userData.name || 'No Name'}
          />

          <ProfileItem
            icon="call-outline"
            label="Mobile Number"
            value={userData.mobile || 'No Mobile'}
          />

          <ProfileItem
            icon="mail-outline"
            label="Email Address"
            value={
              userData.email ||
              auth.currentUser?.email ||
              'No Email'
            }
          />

        </View>

        
        <TouchableOpacity style={styles.logoutButton}
        onPress={() => navigation.replace('Login')}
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

      </ScrollView>

    </SafeAreaView>
  );
}


function ProfileItem({
  icon,
  label,
  value,
}) {

  return (

    <View style={styles.infoRow}>

      <View style={styles.iconContainer}>

        <Ionicons
          name={icon}
          size={22}
          color="#4A90E2"
        />

      </View>

      <View style={styles.infoTextContainer}>

        <Text style={styles.label}>
          {label}
        </Text>

        <Text style={styles.value}>
          {value}
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },

  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7876aaff',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 5,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 15,
  },

  content: {
    alignItems: 'center',
    padding: 20,
  },

  imageContainer: {
    marginTop: 20,
    marginBottom: 15,
  },

  profileImage: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 4,
    borderColor: '#fff',
  },

  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 10,
  },

  userEmail: {
    fontSize: 15,
    color: '#666',
    marginTop: 5,
    marginBottom: 25,
  },

  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 20,
    elevation: 5,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#EAF3FF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  infoTextContainer: {
    marginLeft: 15,
    flex: 1,
  },

  label: {
    fontSize: 14,
    color: '#888',
    marginBottom: 4,
  },

  value: {
    fontSize: 17,
    fontWeight: '600',
    color: '#222',
  },

  logoutButton: {
    marginTop: 30,
    width: '100%',
    height: 55,
    backgroundColor: '#FF4D4D',
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },

  logoutText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },

});