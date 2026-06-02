import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

import { auth, db } from '../../firebaseConfig';

import {
  doc,
  getDoc,
} from 'firebase/firestore';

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

  return (

    <View style={styles.container}>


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

     
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate('BottomTabs', {
            screen: 'Home',
          })
        }
      >
        <Text style={styles.text}>
          Home
        </Text>
      </TouchableOpacity>

     
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate('BottomTabs', {
            screen: 'Profile',
          })
        }
      >
        <Text style={styles.text}>
          Profile
        </Text>
      </TouchableOpacity>


            <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate('BottomTabs', {
            screen: 'Settings',
          })
        }
      >
        <Text style={styles.text}>
          settings
        </Text>
      </TouchableOpacity>

      
      <TouchableOpacity
        style={[styles.button, styles.logout]}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.text}>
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
  backgroundColor: '#7876aaff',
  borderRadius: 20,
  padding: 18,
  marginBottom: 30,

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
  width: 70,
  height: 70,
  borderRadius: 35,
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
    borderRadius: 16,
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

  logout: {
    backgroundColor: '#FF4B5C',
    marginTop: 25,
  },

  text: {
    color: '#222',
    fontSize: 17,
    fontWeight: '600',
  },

});