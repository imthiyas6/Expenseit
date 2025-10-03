// // import React, { useState, useEffect } from 'react';
// // import {
// //   View,
// //   Text,
// //   TextInput,
// //   StyleSheet,
// //   Image,
// //   SafeAreaView,
// //   ScrollView,
// //   TouchableOpacity,
// //   Alert,
// // } from 'react-native';
// // import * as ImagePicker from 'expo-image-picker';
// // import AsyncStorage from '@react-native-async-storage/async-storage';



// // const ProfileScreen = () => {
// //   const [profileImage, setProfileImage] = useState('https://i.pravatar.cc/150?img=12');
// //   const [username, setUsername] = useState('');
// //   const [firstName, setFirstName] = useState('');
// //   const [lastName, setLastName] = useState('');
// //   const [email, setEmail] = useState('');
// //   const [phone, setPhone] = useState('');
// //   const [address, setAddress] = useState('');
// //   const [isExistingProfile, setIsExistingProfile] = useState(false);

// //   useEffect(() => {
// //     loadProfile();
// //   },[]);


// //   const loadProfile = async () => {
// //     try {
// //       const storedData = await AsyncStorage.getItem('userProfile');
// //       if (storedData) {
// //         const profile = JSON.parse(storedData);
// //         setUsername(profile.username);
// //         setFirstName(profile.firstName);
// //         setLastName(profile.lastName);
// //         setEmail(profile.email);
// //         setPhone(profile.phone);
// //         setAddress(profile.address);
// //         if (profile.profileImage) {
// //           setProfileImage(profile.profileImage);
// //         }
// //         setIsExistingProfile(true);
// //       }
// //     } catch (error) {
// //       console.log('Error loading profile:', error);
// //     }
// //   };

// //   const saveProfile = async () => {
// //     if (!username || !firstName || !lastName || !email || !phone || !address) {
// //       Alert.alert('Validation Error', 'All fields are required');
// //       return;
// //     }

// //     const profileData = {
// //       username,
// //       firstName,
// //       lastName,
// //       email,
// //       phone,
// //       address,
// //       profileImage,
// //     };

// //     try {
// //       await AsyncStorage.setItem('userProfile', JSON.stringify(profileData));
// //       Alert.alert('Success', isExistingProfile ? 'Profile updated successfully' : 'Profile saved successfully');
// //       setIsExistingProfile(true);
// //     } catch (error) {
// //       console.log('Error saving profile:', error);
// //       Alert.alert('Error', 'Failed to save profile');
// //     }
// //   };

// //   const pickImage = async () => {
// //     const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
// //     if (!permission.granted) {
// //       Alert.alert('Permission Required', 'Permission to access media library is required!');
// //       return;
// //     }

// //     const result = await ImagePicker.launchImageLibraryAsync({
// //       mediaTypes: ImagePicker.MediaTypeOptions.Images,
// //       quality: 1,
// //       allowsEditing: true,
// //       aspect: [1, 1],
// //     });

// //     if (!result.canceled) {
// //       setProfileImage(result.assets[0].uri);
// //     }
// //   };

// //   return (


// //     <SafeAreaView style={styles.safeContainer}>
// //             <ScrollView contentContainerStyle={styles.container}>
// //               <Text style={styles.title}>My Profile</Text>
// //                 <TouchableOpacity onPress={pickImage}>
// //                 <Image source={{ uri: profileImage }} style={styles.avatar} />
// //           <Text style={styles.editText}>Tap to change photo</Text>
// //         </TouchableOpacity>



// //         <View style={styles.inputContainer}>
// //           <TextInput
// //             style={styles.input}
// //             value={username}
// //             onChangeText={setUsername}
// //             placeholder="Username"
// //             placeholderTextColor="#888"
// //           />
// //           <TextInput
// //             style={styles.input}
// //             value={firstName}
// //             onChangeText={setFirstName}
// //             placeholder="First Name"
// //             placeholderTextColor="#888"
// //           />
// //           <TextInput
// //             style={styles.input}
// //             value={lastName}
// //             onChangeText={setLastName}
// //             placeholder="Last Name"
// //             placeholderTextColor="#888"
// //           />
// //           <TextInput
// //             style={styles.input}
// //             value={email}
// //             onChangeText={setEmail}
// //             placeholder="Email"
// //             keyboardType="email-address"
// //             placeholderTextColor="#888"
// //           />
// //           <TextInput
// //             style={styles.input}
// //             value={phone}
// //             onChangeText={setPhone}
// //             placeholder="Phone Number"
// //             keyboardType="phone-pad"
// //             placeholderTextColor="#888"
// //           />
// //           <TextInput
// //             style={styles.input}
// //             value={address}
// //             onChangeText={setAddress}
// //             placeholder="Address"
// //             multiline
// //             numberOfLines={3}
// //             placeholderTextColor="#888"
// //           />
// //         </View>

// //         <TouchableOpacity style={styles.saveButton} onPress={saveProfile}>
// //           <Text style={styles.saveButtonText}>{isExistingProfile ? 'Update Profile' : 'Save Profile'}</Text>
// //         </TouchableOpacity>
// //       </ScrollView>
// //     </SafeAreaView>
// //   );
// // };

// // const styles = StyleSheet.create({
// //   safeContainer: {
// //     flex: 1,
// //     backgroundColor: '#f5f3f0',//'#f0f4f7',
// //   },
// //   container: {
// //     padding: 20,
// //     alignItems: 'center',
// //   },
// //   avatar: {
// //     justifyContent: 'center',
// //     width: 110,
// //     height: 110,
// //     borderRadius: 55,
// //     borderWidth: 2,
// //     borderColor: '#4e8cff',
// //     marginBottom: 5,
// //   },
// //   editText: {
// //     fontSize: 10,
// //     color: '#4e8cff',
// //     textAlign: 'center',
// //     marginBottom: 10,
// //   },
// //   title: {
// //     fontSize: 26,
// //     fontWeight: 'bold',
// //     color: '#333',
// //     textAlign: 'center',
// //     marginBottom: 20,
// //   },
// //   inputContainer: {
// //     width: '100%',
// //     marginBottom: 20,
// //   },
// //   input: {
// //     height: 50,
// //     backgroundColor: '#fff',
// //     borderRadius: 8,
// //     paddingHorizontal: 15,
// //     marginBottom: 15,
// //     fontSize: 16,
// //     borderColor: '#ddd',
// //     borderWidth: 1,
// //   },
// //   saveButton: {
// //     backgroundColor: '#27ae60',//'#4e8cff',
// //     padding: 15,
// //     borderRadius: 8,
// //     alignItems: 'center',
// //     width: '100%',
// //   },
// //   saveButtonText: {
// //     color: '#fff',
// //     fontSize: 16,
// //     fontWeight: '600',
// //   },
// // });

// // export default ProfileScreen;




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

// const ProfileScreen = () => {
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
//       setIsEditing(false); // return to view mode
//     } catch (error) {
//       console.log('Error saving profile:', error);
//       Alert.alert('Error', 'Failed to save profile');
//     }
//   };

//   const pickImage = async () => {
//     if (!isEditing) return; // prevent changing in view mode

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

//   return (
//     <SafeAreaView style={styles.safeContainer}>
//       <ScrollView contentContainerStyle={styles.container}>
//         {/* Header with title + edit icon */}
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
//               {/* {isEditing && <Text style={styles.editText}>Tap to change photo</Text>} */}
//             </TouchableOpacity>

//             <Text style={styles.fullName}>
//               {firstName} {lastName}
//             </Text>
//             <Text style={styles.username}>@{username}</Text>
//           </View>
//         )}

//         {/* Avatar */}
//         {isEditing && (
//           <TouchableOpacity onPress={pickImage} activeOpacity={isEditing ? 0.7 : 1}>
//             <Image source={{ uri: profileImage }} style={styles.avatar} />
//             <Text style={styles.editText}>Tap to change photo</Text>
//           </TouchableOpacity>
//         )}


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
//               {/* <View style={styles.row}>
//                 <Text style={styles.label}>Username</Text>
//                 <Text style={styles.value}>{username}</Text>
//               </View>
//               <View style={styles.row}>
//                 <Text style={styles.label}>First Name</Text>
//                 <Text style={styles.value}>{firstName}</Text>
//               </View>
//               <View style={styles.row}>
//                 <Text style={styles.label}>Last Name</Text>
//                 <Text style={styles.value}>{lastName}</Text>
//               </View> */}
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
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   safeContainer: {
//     flex: 1,
//     backgroundColor: '#f5f3f0',
//   },
//   container: {
//     padding: 20,
//     alignItems: 'center',
//   },
//   profileCard: {
//     backgroundColor: '#fff',
//     width: '100%',
//     alignItems: 'center',
//     paddingVertical: 20,
//     borderRadius: 12,
//     marginBottom: 20,
//     shadowColor: '#000',
//     shadowOpacity: 0.1,
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   fullName: {
//     fontSize: 20,
//     fontWeight: '700',
//     color: '#333',
//     marginTop: 10,
//   },
//   username: {
//     fontSize: 14,
//     color: '#666',
//     marginTop: 4,
//   },

//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     padding: 15,
//     marginBottom: 10,
//     borderRadius: 8,
//     borderWidth: 1,
//     borderColor: '#ddd',
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#444',
//   },
//   value: {
//     fontSize: 16,
//     color: '#333',
//     flexShrink: 1,
//     textAlign: 'right',
//   },

//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     width: '100%',
//     marginBottom: 50,
//     marginTop: 20,
//   },
//   avatar: {
//     justifyContent: 'center',
//     width: 110,
//     height: 110,
//     borderRadius: 55,
//     borderWidth: 2,
//     borderColor: '#4e8cff',
//     marginBottom: 5,
//   },
//   editText: {
//     fontSize: 10,
//     color: '#4e8cff',
//     textAlign: 'center',
//     marginBottom: 10,
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   inputContainer: {
//     width: '100%',
//     marginBottom: 20,
//   },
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
//   viewText: {
//     fontSize: 16,
//     marginBottom: 12,
//     color: '#333',
//     backgroundColor: '#fff',
//     padding: 12,
//     borderRadius: 8,
//     borderColor: '#ddd',
//     borderWidth: 1,
//   },
//   buttonRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width: '100%',
//   },
//   actionButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//     justifyContent: 'center',
//     padding: 12,
//     marginHorizontal: 5,
//     borderRadius: 8,
//   },
//   actionButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });

// export default ProfileScreen;
