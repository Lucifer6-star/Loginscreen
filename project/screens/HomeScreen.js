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
          color="#4A90E2"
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

      {/* Center Content */}
      <View style={styles.center}>

        <Text style={styles.welcome}>
          Welcome 👋
        </Text>

        <Text style={styles.userName}>
          {userName || 'User'}
        </Text>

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
    backgroundColor: '#4A90E2',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 5,
  },

  menuButton: {
    width: 45,
    height: 45,
    borderRadius: 22,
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  welcome: {
    fontSize: 30,
    color: '#555',
    marginBottom: 10,
  },

  userName: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#222',
  },

});