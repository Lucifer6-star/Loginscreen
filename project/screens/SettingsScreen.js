import React, {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';

import {
  doc,
  getDoc,
  updateDoc,
} from 'firebase/firestore';

import {
  auth,
  db,
} from '../../firebaseConfig';

export default function SettingsScreen({
  navigation,
}) {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [saving, setSaving] = useState(false);



  // ==========================================
  // FETCH USER DATA
  // ==========================================
  useEffect(() => {

    fetchUserData();

  }, []);

  const fetchUserData = async () => {

    try {

      const user = auth.currentUser;

      if (!user) return;

      const docRef = doc(
        db,
        'users',
        user.uid
      );

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {

        const userData = docSnap.data();

        setName(userData?.name || '');

        setEmail(userData?.email || '');

        // YOUR FIREBASE FIELD IS "mobile"
        setPhone(userData?.mobile || '');
      }

    } catch (error) {

      console.log(
        'Fetch Error:',
        error
      );
    }
  };



  // ==========================================
  // UPDATE USER
  // ==========================================
  const updateUser = async () => {

    if (!name.trim()) {

      Alert.alert(
        'Validation',
        'Please enter your name'
      );

      return;
    }

    if (!email.trim()) {

      Alert.alert(
        'Validation',
        'Please enter your email'
      );

      return;
    }

    if (!phone.trim()) {

      Alert.alert(
        'Validation',
        'Please enter your phone number'
      );

      return;
    }

    try {

      setSaving(true);

      const user = auth.currentUser;

      if (!user) return;

      const docRef = doc(
        db,
        'users',
        user.uid
      );

      await updateDoc(docRef, {

        name: name.trim(),

        email: email.trim(),

        mobile: phone.trim(),

      });

      Alert.alert(
        'Success',
        'Profile Updated Successfully'
      );

    } catch (error) {

      console.log(
        'Update Error:',
        error
      );

      Alert.alert(
        'Error',
        'Something went wrong'
      );

    } finally {

      setSaving(false);

    }
  };



  // ==========================================
  // UI
  // ==========================================
  return (

    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >

          <Ionicons
            name="arrow-back"
            size={24}
            color="#fff"
          />

        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Settings
        </Text>

      </View>



      {/* CONTENT */}
      <View style={styles.content}>

        <Text style={styles.heading}>
          Edit Profile
        </Text>



        {/* NAME */}
        <TextInput
          placeholder="Enter Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
          placeholderTextColor="#999"
        />



        {/* EMAIL */}
        <TextInput
          placeholder="Enter Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#999"
        />



        {/* PHONE */}
        <TextInput
          placeholder="Enter Phone"
          value={phone}
          onChangeText={setPhone}
          style={styles.input}
          keyboardType="phone-pad"
          placeholderTextColor="#999"
        />



        {/* BUTTON */}
        <TouchableOpacity
          style={styles.button}
          onPress={updateUser}
          activeOpacity={0.8}
          disabled={saving}
        >

          {saving ? (

            <ActivityIndicator
              color="#fff"
            />

          ) : (

            <Text style={styles.buttonText}>
              Save Changes
            </Text>

          )}

        </TouchableOpacity>

      </View>

    </View>
  );
}



// ==========================================
// STYLES
// ==========================================
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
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
    padding: 20,
  },



  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 30,
    marginTop: 10,
  },



  input: {
    backgroundColor: '#fff',
    height: 55,
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 20,
    elevation: 3,
    fontSize: 16,
    color: '#000',
  },



  button: {
    backgroundColor: '#7876aa',
    height: 55,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
  },



  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

});