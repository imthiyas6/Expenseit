// import React, { useState, useEffect } from 'react';
// import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
// import { signInWithEmailAndPassword, sendPasswordResetEmail, onAuthStateChanged } from 'firebase/auth';
// import { auth } from './firebaseConfig'; // your Firebase config
// import { useNavigation } from '@react-navigation/native';

// export default function LoginScreen() {
//   const navigation = useNavigation();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);

//   // Check if user is already logged in
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       if (user) navigation.replace('MainApp');
//     });
//     return unsubscribe;
//   }, []);

//   // Login function
//   const handleLogin = async () => {
//     if (!email.trim() || !password.trim()) {
//       Alert.alert('Error', 'Please enter both email and password');
//       return;
//     }

//     setLoading(true);
//     try {
//       await signInWithEmailAndPassword(auth, email.trim(), password);
//       navigation.replace('MainApp');
//     } catch (err) {
//       Alert.alert('Login Error', mapAuthError(err.code));
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Forgot Password function
//   const handlePasswordReset = async () => {
//     if (!email.trim()) {
//       Alert.alert('Error', 'Please enter your email to reset password');
//       return;
//     }

//     try {
//       await sendPasswordResetEmail(auth, email.trim());
//       Alert.alert('Success', `A password reset link has been sent to ${email.trim()}.`);
//     } catch (err) {
//       Alert.alert('Error', mapAuthError(err.code));
//     }
//   };

//   return (
//     <View style={{ padding: 20 }}>
//       <TextInput
//         placeholder="Email"
//         value={email}
//         onChangeText={setEmail}
//         style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
//       />
//       <TextInput
//         placeholder="Password"
//         value={password}
//         onChangeText={setPassword}
//         secureTextEntry
//         style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
//       />
//       <TouchableOpacity onPress={handleLogin} style={{ marginVertical: 10 }}>
//         <Text style={{ color: '#fff', backgroundColor: '#007bff', padding: 10, textAlign: 'center' }}>
//           Login
//         </Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={handlePasswordReset}>
//         <Text style={{ color: '#007bff', marginTop: 10 }}>Forgot Password?</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// // Map Firebase errors
// const mapAuthError = (code) => {
//   switch (code) {
//     case 'auth/invalid-email':
//       return 'Invalid email format';
//     case 'auth/wrong-password':
//       return 'Incorrect password';
//     case 'auth/user-not-found':
//       return 'No user found with this email';
//     default:
//       return 'Something went wrong. Please try again.';
//   }
// };



import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { signInWithEmailAndPassword, sendPasswordResetEmail, onAuthStateChanged } from 'firebase/auth'; 
import { auth } from "./firebaseConfig";
import { useNavigation } from '@react-navigation/native';
 

export default function LoginScreen({ navigation }) {
  const navigate = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false); 

  const handleLogin = async () => {
    if (email.trim() === '' || password.trim() === '') {
      setError('Please enter both email and password');
      return;
    }

    setLoading(true); 
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email.trim() ,password);
      const user = userCredential.user;
      if (user) {
        navigation.replace('MainApp'); 
      }
    } catch (err) {
      setError(mapAuthError(err.code)); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,(user)=>{
      if(user) {
        //alreday Logged in,go to main app
        navigate.replace("MainApp");
      }
    });
    return unsubscribe; //clean when component unmounts
  },[]);
  const handlePasswordReset = async () => {
  // 1. Validate input
  if (email.trim() === "") {
    Alert.alert("Error", "Please enter your email to reset password");
    return;
  }

  try {
    // 2. Send password reset email
    
    await sendPasswordResetEmail(auth, email.trim());

    // 3. Notify user
    Alert.alert(
      "Success",
      `A password reset link has been sent to ${email.trim()}. Please check your inbox.`
    );
  } catch (err) {
    console.log("Reset Error:", err.code);

    // 4. Map Firebase error codes to user-friendly messages
    Alert.alert("Error", mapAuthError(err.code));
  }
};

  // const handlePasswordReset = async () => {
  //  if (email.trim() === "") {
  //     Alert.alert("Error", "Please enter your email to reset password");
  //     return;
  //   }
  //   try {
  //     await sendPasswordResetEmail(auth, email.trim());
  //     Alert.alert(
  //       "Success",
  //       `Password reset email has been sent to ${email.trim()}. PLease check  your inbox`
  //     );
  //   } catch (err) {
  //     console.log("Reset Error:", err.code);
  //     Alert.alert("Error", mapAuthError(err.code));
  //   }
  // };

  // Map Firebase error codes to user-friendly messages
  const mapAuthError = (code) => {
    switch (code) {
      case ' (auth/invalid-email).':
        return 'Invalid email format';
      case ' (auth/wrong-password).':
        return 'Incorrect password';
      case ' (auth/user-not-found).':
        return 'No user found with this email';
      default:
        return code;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Email"
        placeholderTextColor="#a9a9a9"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Enter Password"
        placeholderTextColor="#a9a9a9"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      {loading ? (
        <ActivityIndicator size="large" color="#ff3366" /> // Loading indicator
      ) : (
        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>
      )}

      <View style={styles.bottomLinks}>
        <Text onPress={() => navigation.navigate('SignupScreen')} style={styles.linkText}>
          Sign Up
        </Text>

        <TouchableOpacity onPress={handlePasswordReset}>
          <Text style={styles.linkText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#E8F0F2' },
  title: { fontSize: 36, fontWeight: 'bold', color: '#2C3E50', textAlign: 'center', marginBottom: 30 },
  input: { height: 50, backgroundColor: '#fff', borderRadius: 10, paddingLeft: 15, marginBottom: 20 },
  loginButton: { backgroundColor: '#2980B9', borderRadius: 20, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  loginButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  error: { color: 'red', textAlign: 'center', marginBottom: 10 },
  bottomLinks: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  linkText: { color: 'black', fontSize: 16 ,bottom:-19,},
 });

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     padding: 24,
//     backgroundColor:'white', //'#f3f3f3', // Soft light blue/gray
//     borderRadius:20,
    
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color:'#2c3e50', // 2c3e50
//     textAlign: 'center',
//     marginBottom: 30,
//   },
//   input: {
//     height: 50,
//     backgroundColor: '#f3f3f3', //'#ffffff',
//     borderRadius: 12,
//     paddingHorizontal: 15,
//     marginBottom: 16,
//     fontSize: 16,
//     shadowColor: '#ccc',
//     shadowOpacity: 0.06,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   loginButton: {
//     backgroundColor: '#2563eb', //'#ff5e78', // Softer red-pink
//     borderRadius: 12,
//     height: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 20,
//     shadowColor: '#lightgreen',
//     shadowOpacity: 0.2,
//     shadowOffset: { width: 0, height: 4 },
//     shadowRadius: 6,
//     elevation: 4,
//   },
//   loginButtonText: {
//     color: '#fff',
//     fontSize: 17,
//     fontWeight: '600',
//   },
//   error: {
//     color: '#e74c3c',
//     textAlign: 'center',
//     marginBottom: 12,
//     fontSize: 14,
//   },
//   bottomLinks: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginTop: 25,
//     paddingHorizontal: 5,
//   },
//   linkText: {
//     color:'white', //'#ff5e78',
//     fontSize: 15,
//     fontWeight: '500',
//   },
// });
