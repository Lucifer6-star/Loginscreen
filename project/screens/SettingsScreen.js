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
  ScrollView,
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

  const [loading, setLoading] = useState(true);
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

      if (!user) {
        return;
      }

      const docRef = doc(
        db,
        'users',
        user.uid
      );

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {

        const userData = docSnap.data();

        console.log(userData);

        setName(userData?.name || '');

        setEmail(userData?.email || '');

        setPhone(userData?.mobile || '');
      }

    } catch (error) {

      console.log(
        'Fetch Error:',
        error
      );

      Alert.alert(
        'Error',
        'Failed to fetch user data'
      );

    } finally {

      setLoading(false);

    }
  };



  // ==========================================
  // UPDATE USER
  // ==========================================
  const updateUser = async () => {

    // VALIDATION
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

      if (!user) {
        return;
      }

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
  // LOADING SCREEN
  // ==========================================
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
      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.content}>

          <Text style={styles.heading}>
            Edit Profile
          </Text>



          {/* NAME INPUT */}
          <View style={styles.inputContainer}>

            <Ionicons
              name="person-outline"
              size={22}
              color="#666"
            />

            <TextInput
              placeholder="Enter Name"
              value={name}
              onChangeText={setName}
              style={styles.input}
              placeholderTextColor="#999"
            />

          </View>



          {/* EMAIL INPUT */}
          <View style={styles.inputContainer}>

            <Ionicons
              name="mail-outline"
              size={22}
              color="#666"
            />

            <TextInput
              placeholder="Enter Email"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#999"
            />

          </View>



          {/* PHONE INPUT */}
          <View style={styles.inputContainer}>

            <Ionicons
              name="call-outline"
              size={22}
              color="#666"
            />

            <TextInput
              placeholder="Enter Phone"
              value={phone}
              onChangeText={setPhone}
              style={styles.input}
              keyboardType="phone-pad"
              placeholderTextColor="#999"
            />

          </View>



          {/* SAVE BUTTON */}
          <TouchableOpacity
            style={styles.button}
            onPress={updateUser}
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

      </ScrollView>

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



  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },



  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7876aa',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 20,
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



  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 20,
    elevation: 3,
    height: 58,
  },



  input: {
    flex: 1,
    marginLeft: 10,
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