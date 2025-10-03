import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { auth } from './firebaseConfig'; // Adjust path if needed
import { signOut } from 'firebase/auth';

export default function Logout({ navigation }) {
  useEffect(() => {
    const logout = async () => {
      try {
        await signOut(auth);
        navigation.replace('LoginScreen'); // 👈 Replace with your login screen name
      } catch (error) {
        console.error('Error signing out:', error);
      }
    };

    logout();
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#ff3366" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
