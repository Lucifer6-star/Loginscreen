import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';

import { auth, db } from '../../firebaseConfig';

import {
  doc,
  getDoc,
} from 'firebase/firestore';

export default function HomeScreen({
  navigation,
}) {

  const [userName, setUserName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchUser = async () => {

      try {

        const currentUser = auth.currentUser;

        if (currentUser) {

          const docRef = doc(
            db,
            'users',
            currentUser.uid
          );

          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {

            setUserName(
              docSnap.data().name
            );
          }
        }

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }
    };

    fetchUser();

  }, []);

  if (loading) {

    return (

      <View style={styles.loaderContainer}>

        <ActivityIndicator
          size="large"
          color="#7876aa"
        />

      </View>
    );
  }

  return (

    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>

        <TouchableOpacity
          onPress={() =>
            navigation.getParent()?.openDrawer()
          }
          style={styles.menuButton}
        >

          <Ionicons
            name="menu"
            size={30}
            color="#fff"
          />

        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Home
        </Text>

      </View>

      {/* Main Content */}
      <View style={styles.center}>

        <Text style={styles.welcome}>
          Welcome 👋
        </Text>

        <Text style={styles.userName}>
          {userName || 'User'}
        </Text>

        {/* First Row */}
        <View style={styles.cardContainer}>

          <TouchableOpacity style={styles.card}
          onPress={()=> navigation.navigate('Profile')}
          >

            <Ionicons
              name="person"
              size={35}
              color="#7876aa"
            />

            <Text style={styles.cardText}>
              Profile
            </Text>

          </TouchableOpacity>

          <TouchableOpacity style={styles.card}
          onPress={()=> navigation.navigate('Settings')}
          >

            <Ionicons
              name="settings"
              size={35}
              color="#7876aa"
            />

            <Text style={styles.cardText}>
              Settings
            </Text>

          </TouchableOpacity>

        </View>

        {/* Second Row */}
        <View style={styles.cardContainer}>

          <TouchableOpacity style={styles.card}>

            <Ionicons
              name="notifications"
              size={35}
              color="#7876aa"
            />

            <Text style={styles.cardText}>
              Alerts
            </Text>

          </TouchableOpacity>

          <TouchableOpacity style={styles.card}>

            <Ionicons
              name="help-circle"
              size={35}
              color="#7876aa"
            />

            <Text style={styles.cardText}>
              Help
            </Text>

          </TouchableOpacity>

        </View>


   <View style={styles.box}></View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7876aa',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 5,
  },

  menuButton: {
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

  center: {
    flex: 1,
    padding: 20,
  },

  welcome: {
    fontSize: 28,
    color: '#555',
    marginTop: 20,
  },

  userName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 30,
  },

  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  card: {
    width: '47%',
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  cardText: {
    marginTop: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },

box: {
  width: '95%',
  height: 250,

  backgroundColor: '#fff',

  borderRadius: 20,

  padding: 20,

  marginTop: 20,
  alignSelf: 'center',

  justifyContent: 'center',
  alignItems: 'center',

  elevation: 5,
}

});