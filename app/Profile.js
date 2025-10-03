// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   Image,
//   SafeAreaView,
//   ScrollView,
//   TouchableOpacity,
//   Alert,
// } from 'react-native';
// import * as ImagePicker from 'expo-image-picker';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { Ionicons } from '@expo/vector-icons';
// import { FontAwesome } from '@expo/vector-icons';
// import { deleteUser, signOut } from "firebase/auth"; 
// import { auth } from "./firebaseConfig"; // ✅ your firebase config

// const ProfileScreen = ({ navigation }) => {
//   const [profileImage, setProfileImage] = useState('https://i.pravatar.cc/150?img=12');
//   const [username, setUsername] = useState('');
//   const [firstName, setFirstName] = useState('');
//   const [lastName, setLastName] = useState('');
//   const [email, setEmail] = useState('');
//   const [phone, setPhone] = useState('');
//   const [address, setAddress] = useState('');
//   const [isExistingProfile, setIsExistingProfile] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);

//   useEffect(() => {
//     loadProfile();
//   }, []);

//   const loadProfile = async () => {
//     try {
//       const storedData = await AsyncStorage.getItem('userProfile');
//       if (storedData) {
//         const profile = JSON.parse(storedData);
//         setUsername(profile.username);
//         setFirstName(profile.firstName);
//         setLastName(profile.lastName);
//         setEmail(profile.email);
//         setPhone(profile.phone);
//         setAddress(profile.address);
//         if (profile.profileImage) {
//           setProfileImage(profile.profileImage);
//         }
//         setIsExistingProfile(true);
//       }
//     } catch (error) {
//       console.log('Error loading profile:', error);
//     }
//   };

//   const saveProfile = async () => {
//     if (!username || !firstName || !lastName || !email || !phone || !address) {
//       Alert.alert('Validation Error', 'All fields are required');
//       return;
//     }

//     const profileData = {
//       username,
//       firstName,
//       lastName,
//       email,
//       phone,
//       address,
//       profileImage,
//     };

//     try {
//       await AsyncStorage.setItem('userProfile', JSON.stringify(profileData));
//       Alert.alert('Success', isExistingProfile ? 'Profile updated successfully' : 'Profile saved successfully');
//       setIsExistingProfile(true);
//       setIsEditing(false);
//     } catch (error) {
//       console.log('Error saving profile:', error);
//       Alert.alert('Error', 'Failed to save profile');
//     }
//   };

//   const pickImage = async () => {
//     if (!isEditing) return;

//     const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (!permission.granted) {
//       Alert.alert('Permission Required', 'Permission to access media library is required!');
//       return;
//     }

//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       quality: 1,
//       allowsEditing: true,
//       aspect: [1, 1],
//     });

//     if (!result.canceled) {
//       setProfileImage(result.assets[0].uri);
//     }
//   };

//   // ✅ Delete Account Handler
//   const handleDeleteAccount = async () => {
//     Alert.alert(
//       "Delete Account",
//       "Are you sure you want to delete your account? This action cannot be undone.",
//       [
//         { text: "Cancel", style: "cancel" },
//         {
//           text: "OK",
//           style: "destructive",
//           onPress: async () => {
//             try {
//               const user = auth.currentUser;
//               if (user) {
//                 await deleteUser(user); // delete from Firebase Auth
//                 await AsyncStorage.removeItem("userProfile"); // clear local storage
//                 await signOut(auth); // ensure logout
//                 Alert.alert("Deleted", "Your account has been deleted.");
//                 navigation.replace("LoginScreen"); // redirect to login
//               } else {
//                 Alert.alert("Error", "No user is currently logged in.");
//               }
//             } catch (error) {
//               console.log("Delete Error:", error);
//               if (error.code === "auth/requires-recent-login") {
//                 Alert.alert("Error", "Please re-login to delete your account.");
//               } else {
//                 Alert.alert("Error", "Failed to delete account.");
//               }
//             }
//           },
//         },
//       ]
//     );
//   };

//   return (
//     <SafeAreaView style={styles.safeContainer}>
//       <ScrollView contentContainerStyle={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.title}>My Profile</Text>
//           {!isEditing && (
//             <TouchableOpacity onPress={() => setIsEditing(true)}>
//               <FontAwesome name="edit" size={26} color="#4e8cff" />
//             </TouchableOpacity>
//           )}
//         </View>

//         {/* Profile Card */}
//         {!isEditing && (
//           <View style={styles.profileCard}>
//             <TouchableOpacity onPress={pickImage} activeOpacity={isEditing ? 0.7 : 1}>
//               <Image source={{ uri: profileImage }} style={styles.avatar} />
//             </TouchableOpacity>
//             <Text style={styles.fullName}>{firstName} {lastName}</Text>
//             <Text style={styles.username}>@{username}</Text>
//           </View>
//         )}

//         {/* Avatar in Edit Mode */}
//         {isEditing && (
//           <TouchableOpacity onPress={pickImage}>
//             <Image source={{ uri: profileImage }} style={styles.avatar} />
//             <Text style={styles.editText}>Tap to change photo</Text>
//           </TouchableOpacity>
//         )}

//         {/* Profile Details */}
//         <View style={styles.inputContainer}>
//           {isEditing ? (
//             <>
//               <TextInput style={styles.input} value={username} onChangeText={setUsername} placeholder="Username" />
//               <TextInput style={styles.input} value={firstName} onChangeText={setFirstName} placeholder="First Name" />
//               <TextInput style={styles.input} value={lastName} onChangeText={setLastName} placeholder="Last Name" />
//               <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />
//               <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Phone Number" keyboardType="phone-pad" />
//               <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholder="Address" multiline numberOfLines={3} />
//             </>
//           ) : (
//             <>
//               <View style={styles.row}>
//                 <Text style={styles.label}>Email</Text>
//                 <Text style={styles.value}>{email}</Text>
//               </View>
//               <View style={styles.row}>
//                 <Text style={styles.label}>Phone</Text>
//                 <Text style={styles.value}>{phone}</Text>
//               </View>
//               <View style={styles.row}>
//                 <Text style={styles.label}>Address</Text>
//                 <Text style={styles.value}>{address}</Text>
//               </View>
//             </>
//           )}
//         </View>

//         {/* Save / Cancel Buttons */}
//         {isEditing && (
//           <View style={styles.buttonRow}>
//             <TouchableOpacity style={[styles.actionButton, { backgroundColor: '#27ae60' }]} onPress={saveProfile}>
//               <Ionicons name="save" size={18} color="#fff" />
//               <Text style={styles.actionButtonText}> Save</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={[styles.actionButton, { backgroundColor: '#e74c3c' }]} onPress={() => setIsEditing(false)}>
//               <Ionicons name="close" size={18} color="#fff" />
//               <Text style={styles.actionButtonText}> Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         )}

//         {/* ✅ Delete Account Button */}
//         <TouchableOpacity
//           style={[styles.actionButton, { backgroundColor: '#c0392b', marginTop: 30 }]}
//           onPress={handleDeleteAccount}
//         >
//           <Ionicons name="trash-bin" size={18} color="#fff" />
//           <Text style={styles.actionButtonText}> Delete / Deactivate Account</Text>
//         </TouchableOpacity>

//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeContainer: { flex: 1, backgroundColor: '#f5f3f0' },
//   container: { padding: 20, alignItems: 'center' },
//   profileCard: {
//     backgroundColor: '#fff',
//     width: '100%',
//     alignItems: 'center',
//     paddingVertical: 20,
//     borderRadius: 12,
//     marginBottom: 20,
//     elevation: 3,
//   },
//   fullName: { fontSize: 20, fontWeight: '700', color: '#333', marginTop: 10 },
//   username: { fontSize: 14, color: '#666', marginTop: 4 },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     backgroundColor: '#fff',
//     padding: 15,
//     marginBottom: 10,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },
//   label: { fontSize: 16, fontWeight: '600', color: '#444' },
//   value: { fontSize: 16, color: '#333', flexShrink: 1, textAlign: 'right' },
//   header: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 50, marginTop: 20 },
//   avatar: { width: 110, height: 110, borderRadius: 55, borderWidth: 2, borderColor: '#4e8cff', marginBottom: 5 },
//   editText: { fontSize: 10, color: '#4e8cff', textAlign: 'center', marginBottom: 10 },
//   title: { fontSize: 26, fontWeight: 'bold', color: '#333' },
//   inputContainer: { width: '100%', marginBottom: 20 },
//   input: {
//     height: 50,
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     paddingHorizontal: 15,
//     marginBottom: 15,
//     fontSize: 16,
//     borderColor: '#ddd',
//     borderWidth: 1,
//   },
//   buttonRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
//   actionButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 12,
//     borderRadius: 8,
//   },
//   actionButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
// });

// export default ProfileScreen;


// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   StyleSheet,
//   Image,
//   SafeAreaView,
//   ScrollView,
//   TouchableOpacity,
//   Alert,
// } from 'react-native';
// import * as ImagePicker from 'expo-image-picker';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { Ionicons } from '@expo/vector-icons';
// import { FontAwesome } from '@expo/vector-icons';
// import { deleteUser, signOut, onAuthStateChanged } from "firebase/auth"; 
// import { auth } from "./firebaseConfig";

// const ProfileScreen = ({ navigation }) => {
//   const [profileImage, setProfileImage] = useState('admin.png?img=12');
//   const [username, setUsername] = useState('');
//   const [firstName, setFirstName] = useState('');
//   const [lastName, setLastName] = useState('');
//   const [email, setEmail] = useState('');
//   const [phone, setPhone] = useState('');
//   const [address, setAddress] = useState('');
//   const [isExistingProfile, setIsExistingProfile] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);

//   // ✅ Track user login state
//   const [currentUser, setCurrentUser] = useState(null);

//   useEffect(() => {
//     loadProfile();

//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       setCurrentUser(user); // null if not logged in
//     });
//     return unsubscribe;
//   }, []);

//   const loadProfile = async () => {
//     try {
//       const storedData = await AsyncStorage.getItem('userProfile');
//       if (storedData) {
//         const profile = JSON.parse(storedData);
//         setUsername(profile.username);
//         setFirstName(profile.firstName);
//         setLastName(profile.lastName);
//         setEmail(profile.email);
//         setPhone(profile.phone);
//         setAddress(profile.address);
//         if (profile.profileImage) {
//           setProfileImage(profile.profileImage);
//         }
//         setIsExistingProfile(true);
//       }
//     } catch (error) {
//       console.log('Error loading profile:', error);
//     }
//   };

//   const saveProfile = async () => {
//     if (!username || !firstName || !lastName || !email || !phone || !address) {
//       Alert.alert('Validation Error', 'All fields are required');
//       return;
//     }

//     const profileData = { username, firstName, lastName, email, phone, address, profileImage };

//     try {
//       await AsyncStorage.setItem('userProfile', JSON.stringify(profileData));
//       Alert.alert('Success', isExistingProfile ? 'Profile updated successfully' : 'Profile saved successfully');
//       setIsExistingProfile(true);
//       setIsEditing(false);
//     } catch (error) {
//       console.log('Error saving profile:', error);
//       Alert.alert('Error', 'Failed to save profile');
//     }
//   };

//   const pickImage = async () => {
//     if (!isEditing) return;

//     const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (!permission.granted) {
//       Alert.alert('Permission Required', 'Permission to access media library is required!');
//       return;
//     }

//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       quality: 1,
//       allowsEditing: true,
//       aspect: [1, 1],
//     });

//     if (!result.canceled) {
//       setProfileImage(result.assets[0].uri);
//     }
//   };

//   // ✅ Delete Account Handler
//   const handleDeleteAccount = async () => {
//     Alert.alert(
//       "Delete Account",
//       "Are you sure you want to delete your account? This action cannot be undone.",
//       [
//         { text: "Cancel", style: "cancel" },
//         {
//           text: "OK",
//           style: "destructive",
//           onPress: async () => {
//             try {
//               if (!auth.currentUser) {
//                 Alert.alert("Error", "No user is currently logged in.");
//                 return;
//               }
//               await deleteUser(auth.currentUser); // delete from Firebase
//               await AsyncStorage.removeItem("userProfile"); // clear local
//               await signOut(auth); // logout
//               Alert.alert("Deleted", "Your account has been deleted.");
//               navigation.replace("LoginScreen");
//             } catch (error) {
//               console.log("Delete Error:", error);
//               if (error.code === "auth/requires-recent-login") {
//                 Alert.alert("Error", "Please re-login to delete your account.");
//               } else {
//                 Alert.alert("Error", "Failed to delete account.");
//               }
//             }
//           },
//         },
//       ]
//     );
//   };

//   return (
//     <SafeAreaView style={styles.safeContainer}>
//       <ScrollView contentContainerStyle={styles.container}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.title}>My Profile</Text>
//           {!isEditing && (
//             <TouchableOpacity onPress={() => setIsEditing(true)}>
//               <FontAwesome name="edit" size={26} color="#4e8cff" />
//             </TouchableOpacity>
//           )}
//         </View>

//         {/* Profile Card */}
//         {!isEditing && (
//           <View style={styles.profileCard}>
//             <TouchableOpacity onPress={pickImage} activeOpacity={isEditing ? 0.7 : 1}>
//               <Image source={{ uri: profileImage }} style={styles.avatar} />
//             </TouchableOpacity>
//             <Text style={styles.fullName}>{firstName} {lastName}</Text>
//             <Text style={styles.username}>@{username}</Text>
//           </View>
//         )}

//         {/* Avatar in Edit Mode */}
//         {isEditing && (
//           <TouchableOpacity onPress={pickImage}>
//             <Image source={{ uri: profileImage }} style={styles.avatar} />
//             <Text style={styles.editText}>Tap to change photo</Text>
//           </TouchableOpacity>
//         )}

//         {/* Profile Details */}
//         <View style={styles.inputContainer}>
//           {isEditing ? (
//             <>
//               <TextInput style={styles.input} value={username} onChangeText={setUsername} placeholder="Username" />
//               <TextInput style={styles.input} value={firstName} onChangeText={setFirstName} placeholder="First Name" />
//               <TextInput style={styles.input} value={lastName} onChangeText={setLastName} placeholder="Last Name" />
//               <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />
//               <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Phone Number" keyboardType="phone-pad" />
//               <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholder="Address" multiline numberOfLines={3} />
//             </>
//           ) : (
//             <>
//               <View style={styles.row}>
//                 <Text style={styles.label}>Email</Text>
//                 <Text style={styles.value}>{email}</Text>
//               </View>
//               <View style={styles.row}>
//                 <Text style={styles.label}>Phone</Text>
//                 <Text style={styles.value}>{phone}</Text>
//               </View>
//               <View style={styles.row}>
//                 <Text style={styles.label}>Address</Text>
//                 <Text style={styles.value}>{address}</Text>
//               </View>
//             </>
//           )}
//         </View>

//         {/* Save / Cancel Buttons */}
//         {isEditing && (
//           <View style={styles.buttonRow}>
//             <TouchableOpacity style={[styles.actionButton, { backgroundColor: '#27ae60' }]} onPress={saveProfile}>
//               <Ionicons name="save" size={18} color="#fff" />
//               <Text style={styles.actionButtonText}> Save</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={[styles.actionButton, { backgroundColor: '#e74c3c' }]} onPress={() => setIsEditing(false)}>
//               <Ionicons name="close" size={18} color="#fff" />
//               <Text style={styles.actionButtonText}> Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         )}

//         {/* ✅ Delete Account Button (Disabled if not logged in) */}
//         <TouchableOpacity
//           style={[
//             styles.actionButton,
//             {
//               backgroundColor: currentUser ? '#c0392b' : '#aaa',
//               marginTop: 30,
//               opacity: currentUser ? 1 : 0.5,
//             },
//           ]}
//           disabled={!currentUser}
//           onPress={handleDeleteAccount}
//         >
//           <Ionicons name="trash-bin" size={18} color="#fff" />
//           <Text style={styles.actionButtonText}> Delete / Deactivate Account</Text>
//         </TouchableOpacity>

//         {/* Optional: Show message if not logged in */}
//         {!currentUser && (
//           <Text style={{ marginTop: 10, color: '#777', fontSize: 13 }}>
//             Login required to delete account
//           </Text>
//         )}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeContainer: { flex: 1, backgroundColor: '#f5f3f0' },
//   container: { padding: 20, alignItems: 'center' },
//   profileCard: {
//     backgroundColor: '#fff',
//     width: '100%',
//     alignItems: 'center',
//     paddingVertical: 20,
//     borderRadius: 12,
//     marginBottom: 20,
//     elevation: 3,
//   },
//   fullName: { fontSize: 20, fontWeight: '700', color: '#333', marginTop: 10 },
//   username: { fontSize: 14, color: '#666', marginTop: 4 },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     backgroundColor: '#fff',
//     padding: 15,
//     marginBottom: 10,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },
//   label: { fontSize: 16, fontWeight: '600', color: '#444' },
//   value: { fontSize: 16, color: '#333', flexShrink: 1, textAlign: 'right' },
//   header: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 50, marginTop: 20 },
//   avatar: { width: 110, height: 110, borderRadius: 55, borderWidth: 2, borderColor: '#4e8cff', marginBottom: 5 },
//   editText: { fontSize: 10, color: '#4e8cff', textAlign: 'center', marginBottom: 10 },
//   title: { fontSize: 26, fontWeight: 'bold', color: '#333' },
//   inputContainer: { width: '100%', marginBottom: 20 },
//   input: {
//     height: 50,
//     backgroundColor: '#fff',
//     borderRadius: 8,
//     paddingHorizontal: 15,
//     marginBottom: 15,
//     fontSize: 16,
//     borderColor: '#ddd',
//     borderWidth: 1,
//   },
//   buttonRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
//   actionButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 12,
//     borderRadius: 8,
//   },
//   actionButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
// });

// export default ProfileScreen;


import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Image,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { deleteUser, signOut, onAuthStateChanged } from "firebase/auth"; 
import { auth } from "./firebaseConfig";


const ProfileScreen = ({ navigation }) => {
  const [profileImage, setProfileImage] = useState('https://i.pravatar.cc/150?img=12');
  const [username, setUsername] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isExistingProfile, setIsExistingProfile] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Track user login state
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    loadProfile();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return unsubscribe;
  }, []);

  const loadProfile = async () => {
    try {
      const storedData = await AsyncStorage.getItem('userProfile');
      if (storedData) {
        const profile = JSON.parse(storedData);
        setUsername(profile.username);
        setFirstName(profile.firstName);
        setLastName(profile.lastName);
        setEmail(profile.email);
        setPhone(profile.phone);
        setAddress(profile.address);
        if (profile.profileImage) setProfileImage(profile.profileImage);
        setIsExistingProfile(true);
      }
    } catch (error) {
      console.log('Error loading profile:', error);
    }
  };

  const saveProfile = async () => {
    if (!username || !firstName || !lastName || !email || !phone || !address) {
      Alert.alert('Validation Error', 'All fields are required');
      return;
    }

    const profileData = { username, firstName, lastName, email, phone, address, profileImage };

    try {
      await AsyncStorage.setItem('userProfile', JSON.stringify(profileData));
      Alert.alert('Success', isExistingProfile ? 'Profile updated successfully' : 'Profile saved successfully');
      setIsExistingProfile(true);
      setIsEditing(false);
    } catch (error) {
      console.log('Error saving profile:', error);
      Alert.alert('Error', 'Failed to save profile');
    }
  };

  const pickImage = async () => {
    if (!isEditing) return;

    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission Required', 'Permission to access media library is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      allowsEditing: true,
      aspect: [1, 1],
    });

    if (!result.canceled) setProfileImage(result.assets[0].uri);
  };

  // Delete Account Handler
  const handleDeleteAccount = async () => {
    if (!currentUser) return;

    Alert.alert(
      "Confirm Deletion",
      "Are you sure you want to delete your account? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteUser(auth.currentUser); // Firebase delete
              await AsyncStorage.removeItem("userProfile"); // clear local storage
              await signOut(auth); // logout
              Alert.alert("Deleted", "Your account has been deleted.");
              navigation.replace("LoginScreen");
            } catch (error) {
              console.log("Delete Error:", error);
              if (error.code === "auth/requires-recent-login") {
                Alert.alert("Error", "Please re-login to delete your account.");
              } else {
                Alert.alert("Error", "Failed to delete account.");
              }
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Profile</Text>
          {!isEditing && (
            <TouchableOpacity onPress={() => setIsEditing(true)}>
              <FontAwesome name="edit" size={26} color="#4e8cff" />
            </TouchableOpacity>
          )}
        </View>

        {/* Profile Card */}
        {!isEditing ? (
          <View style={styles.profileCard}>
            <TouchableOpacity onPress={pickImage}>
              <Image source={{ uri: profileImage }} style={styles.avatar} />
            </TouchableOpacity>
            <Text style={styles.fullName}>{firstName} {lastName}</Text>
            <Text style={styles.username}>@{username}</Text>
          </View>
        ) : (
          <TouchableOpacity onPress={pickImage}>
            <Image source={{ uri: profileImage }} style={styles.avatar} />
            <Text style={styles.editText}>Tap to change photo</Text>
          </TouchableOpacity>
        )}

        {/* Profile Details */}
        <View style={styles.inputContainer}>
          {isEditing ? (
            <>
              <TextInput style={styles.input} value={username} onChangeText={setUsername} placeholder="Username" />
              <TextInput style={styles.input} value={firstName} onChangeText={setFirstName} placeholder="First Name" />
              <TextInput style={styles.input} value={lastName} onChangeText={setLastName} placeholder="Last Name" />
              <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" />
              <TextInput style={styles.input} value={phone} onChangeText={setPhone} placeholder="Phone Number" keyboardType="phone-pad" />
              <TextInput style={styles.input} value={address} onChangeText={setAddress} placeholder="Address" multiline numberOfLines={3} />
            </>
          ) : (
            <>
              <View style={styles.row}>
                <Text style={styles.label}>Email</Text>
                <Text style={styles.value}>{email}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Phone</Text>
                <Text style={styles.value}>{phone}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.label}>Address</Text>
                <Text style={styles.value}>{address}</Text>
              </View>
            </>
          )}
        </View>

        {/* Save / Cancel Buttons */}
        {isEditing && (
          <View style={styles.buttonRow}>
            <TouchableOpacity style={[styles.actionButton, styles.saveButton]} onPress={saveProfile}>
              <Ionicons name="save" size={18} color="#fff" />
              <Text style={styles.actionButtonText}> Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, styles.cancelButton]} onPress={() => setIsEditing(false)}>
              <Ionicons name="close" size={18} color="#fff" />
              <Text style={styles.actionButtonText}> Cancel</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Delete Account Button */}
        <TouchableOpacity
          style={[
            styles.deleteButton,
            { opacity: currentUser ? 1 : 0.5 },
          ]}
          disabled={!currentUser}
          onPress={handleDeleteAccount}
        >
          <Ionicons name="trash-bin" size={20} color="#fff" />
          <Text style={styles.deleteButtonText}> Delete / Deactivate Account</Text>
        </TouchableOpacity>
        {!currentUser && (
          <Text style={{ marginTop: 10, color: '#777', fontSize: 13 }}>
            Login required to delete account
          </Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: '#f5f3f0' },
  container: { padding: 20, alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 40, marginTop: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#333' },
  profileCard: {
    backgroundColor: '#fff',
    width: '100%',
    alignItems: 'center',
    paddingVertical: 25,
    borderRadius: 16,
    marginBottom: 25,
    elevation: 4,
  },
  fullName: { fontSize: 22, fontWeight: '700', color: '#333', marginTop: 10 },
  username: { fontSize: 14, color: '#666', marginTop: 4 },
  avatar: { width: 120, height: 120, borderRadius: 60, borderWidth: 2, borderColor: '#4e8cff', marginBottom: 8 },
  editText: { fontSize: 12, color: '#4e8cff', textAlign: 'center', marginBottom: 15 },
  inputContainer: { width: '100%', marginBottom: 20 },
  input: {
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  label: { fontSize: 16, fontWeight: '600', color: '#444' },
  value: { fontSize: 16, color: '#333', flexShrink: 1, textAlign: 'right' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', width: '100%', marginBottom: 20 },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 5,
  },
  saveButton: { backgroundColor: '#27ae60' },
  cancelButton: { backgroundColor: '#e74c3c' },
  actionButtonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#c0392b',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    width: '100%',
  },
  deleteButtonText: { color: '#fff', fontSize: 16, fontWeight: '700', marginLeft: 8 },
});

export default ProfileScreen;
