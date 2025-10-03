import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { getAuth, confirmPasswordReset } from 'firebase/auth'; 
import * as Linking from 'expo-linking';
import { useNavigation } from '@react-navigation/native';

export default function PasswordResetScreen() {
  const navigation = useNavigation();
  const [oobCode, setOobCode] = useState(null);
  const [newPassword, setNewPassword] = useState('');

  // Detect the link with oobCode
  useEffect(() => {
    const getLink = async () => {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) handleUrl(initialUrl);
    };

    const handleUrl = (url) => {
      const { queryParams } = Linking.parse(url);
      if (queryParams.oobCode) setOobCode(queryParams.oobCode);
      else Alert.alert('Error', 'Invalid password reset link');
    };

    getLink();
  }, []);

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      Alert.alert('Error', 'Please enter a new password');
      return;
    }
    try {
      const auth = getAuth();
      await confirmPasswordReset(auth, oobCode, newPassword);
      Alert.alert('Success', 'Password has been reset!');
      navigation.replace('Login');
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  if (!oobCode) return <Text style={{ padding: 20 }}>Waiting for reset link...</Text>;

  return (
    <View style={{ padding: 20 }}>
      <Text>Enter your new password:</Text>
      <TextInput
        secureTextEntry
        placeholder="New Password"
        value={newPassword}
        onChangeText={setNewPassword}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />
      <Button title="Reset Password" onPress={handleResetPassword} />
    </View>
  );
}
