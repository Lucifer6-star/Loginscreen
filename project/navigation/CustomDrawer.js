import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function CustomDrawer({
  navigation,
}) {

  return (

    <View style={styles.container}>

      {/* Title */}
      <Text style={styles.title}>
        Menu
      </Text>

      {/* Home */}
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

      {/* Profile */}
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

      {/* Logout */}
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
    padding: 20,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 40,
    color: '#000',
  },

  button: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  logout: {
    backgroundColor: '#E74C3C',
    marginTop: 20,
  },

  text: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

});