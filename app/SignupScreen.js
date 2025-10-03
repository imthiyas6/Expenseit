// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
// import { createUserWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth'; //
// import { auth, db } from "./firebaseConfig";
// // import { collection, doc, setDoc } from 'firebase/firestore'; 
// import { doc, setDoc } from 'firebase/firestore';
// export default function SignupScreen({ navigation }) {
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [email, setEmail] = useState('');
//   const [error, setError] = useState('');

//   const handleSignup = async () => {
//     try {
      
//       const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//       const user = userCredential.user;

//       // await setDoc(doc(db, 'users', user.uid), {
//       //   username: username,
//       //   email: email,
//       // });
      
// // After createUserWithEmailAndPassword
// await setDoc(doc(db, 'users', user.uid), {
//   username: username.trim(),
//   email: email.trim(),
// });

//       console.log('User data saved in Firestore');
//       navigation.replace('Login'); 
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   const handlePasswordReset = async () => {
//     if (!email) {
//       Alert.alert('Error', 'Please enter your email to reset the password.');
//       return;
//     }
//     try {
//       await sendPasswordResetEmail(auth, email);
//       Alert.alert('Success', 'Password reset link sent! Check your email.');
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Sign Up</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Enter Email"
//         placeholderTextColor="#a9a9a9"
//         value={email}
//         onChangeText={setEmail}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Enter Username"
//         placeholderTextColor="#a9a9a9"
//         value={username}
//         onChangeText={setUsername}
//       />
//       <TextInput
//         style={styles.input}
//         placeholder="Enter Password"
//         placeholderTextColor="#a9a9a9"
//         secureTextEntry
//         value={password}
//         onChangeText={setPassword}
//       />

//       {error ? <Text style={styles.error}>{error}</Text> : null}

//       <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
//         <Text style={styles.signupButtonText}>Sign Up</Text>
//       </TouchableOpacity>

//       <View style={styles.bottomLinks}>
//         <Text onPress={() => navigation.navigate('Login')} style={styles.signText}>Sign In</Text>
//       </View>

//       <TouchableOpacity onPress={handlePasswordReset}>
//         <Text style={styles.forgotText}>Forgot Password?</Text>
//       </TouchableOpacity>
//     </View>
//   );
//  }

// const styles = StyleSheet.create({
//   container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#f5f5f5' },
//   title: { fontSize: 36, fontWeight: 'bold', color: '#333', textAlign: 'center', marginBottom: 30 },
//   input: { height: 50, backgroundColor: '#fff', borderRadius: 25, paddingLeft: 15, marginBottom: 20 },
//   signupButton: { backgroundColor: '#2563eb', borderRadius: 25, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
//   signupButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
//   error: { color: 'red', textAlign: 'center', marginBottom: 10 },
//   bottomLinks: {flexDirection:'row', justifyContent: 'left', marginTop: 50 },
//   signText: { color: 'black', fontSize: 15,textAlign:'left',marginBottom:-26,},
//   forgotText:{textAlign:'right',marginBottom:39,fontSize:15,},
// });


// import React, { useState } from 'react';
// import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
// import { createUserWithEmailAndPassword,signOut } from 'firebase/auth';
// import { auth, db } from "./firebaseConfig";
// import { doc, setDoc } from 'firebase/firestore'; 
// import { useNavigation } from '@react-navigation/native';

// export default function SignupScreen() {
//   const navigation = useNavigation(); 
//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');

//   const handleSignup = async () => {
//     if (!username.trim() || !email.trim() || !password.trim()) {
//       setError("All fields are required");
//       return;
//     }

//     try {
//       const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
//       const user = userCredential.user;

//       // Save user info in Firestore
//       await setDoc(doc(db, 'users', user.uid), {
//         username: username.trim(),
//         email: email.trim(),
//       });
//       await signOut(auth);

//       // Alert.alert("Success", "Account created! Please login.");
//       navigation.replace('LoginScreen');

//     } catch (err) {
//       console.log("Signup Error:",err);
//       setError(mapAuthError(err.message));
//     }
//   };

//   const mapAuthError = (message) => {
//     switch (message) {
//       case 'Firebase: Error (auth/email-already-in-use).':
//         return 'Email already in use';
//       case 'Firebase: Error (auth/invalid-email).':
//         return 'Invalid email format';
//       case 'Firebase: Error (auth/weak-password).':
//         return 'Password should be at least 6 characters';
//       default:
//         return message;
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Sign Up</Text>

//       <TextInput placeholder="Username" style={styles.input} value={username} onChangeText={setUsername} />
//       <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
//       <TextInput placeholder="Password" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />

//       {error ? <Text style={styles.error}>{error}</Text> : null}

//       <TouchableOpacity style={styles.button} onPress={handleSignup}>
//         <Text style={styles.buttonText}>Sign Up</Text>
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
//         <Text style={styles.linkText}>Already have an account? Login</Text>
//       </TouchableOpacity>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex:1, justifyContent:'center', padding:30, backgroundColor:'#f5f5f5' },
//   title: { fontSize:36, fontWeight:'bold', textAlign:'center', marginBottom:30 },
//   input: { height:50, backgroundColor:'#fff', borderRadius:25, paddingLeft:15, marginBottom:20 },
//   button: { height:50, backgroundColor:'#2563eb', borderRadius:25, justifyContent:'center', alignItems:'center', marginTop:20 },
//   buttonText: { color:'#fff', fontSize:18, fontWeight:'bold' },
//   error: { color:'red', textAlign:'center', marginBottom:10 },
//   linkText: { color:'black', textAlign:'center', marginTop:15 },
// });


import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth, db } from "./firebaseConfig";
import { doc, setDoc } from 'firebase/firestore'; 
import { useNavigation } from '@react-navigation/native';

export default function SignupScreen() {
  const navigation = useNavigation(); 
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async () => {
    if (!username.trim() || !email.trim() || !password.trim()) {
      setError("All fields are required");
      return;
    }

    try {
      // Create user
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const user = userCredential.user;

      // Save user info in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        username: username.trim(),
        email: email.trim(),
      });

      // Prevent auto-login
      await signOut(auth);

      // Direct to Login screen
      navigation.replace('LoginScreen');

    } catch (err) {
      console.log("Signup Error:", err);
      setError(mapAuthError(err.message));
    }
  };

  const mapAuthError = (message) => {
    switch (message) {
      case 'Firebase: Error (auth/email-already-in-use).':
        return 'Email already in use';
      case 'Firebase: Error (auth/invalid-email).':
        return 'Invalid email format';
      case 'Firebase: Error (auth/weak-password).':
        return 'Password should be at least 6 characters';
      default:
        return message;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput placeholder="Username" style={styles.input} value={username} onChangeText={setUsername} />
      <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput placeholder="Password" style={styles.input} value={password} onChangeText={setPassword} secureTextEntry />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('LoginScreen')}>
        <Text style={styles.linkText}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', padding:30, backgroundColor:'#f5f5f5' },
  title: { fontSize:36, fontWeight:'bold', textAlign:'center', marginBottom:30 },
  input: { height:50, backgroundColor:'#fff', borderRadius:25, paddingLeft:15, marginBottom:20 },
  button: { height:50, backgroundColor:'#2563eb', borderRadius:25, justifyContent:'center', alignItems:'center', marginTop:20 },
  buttonText: { color:'#fff', fontSize:18, fontWeight:'bold' },
  error: { color:'red', textAlign:'center', marginBottom:10 },
  linkText: { color:'black', textAlign:'center', marginTop:15 },
});
