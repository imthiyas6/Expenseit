// import React, { useEffect } from 'react';
// import { Stack } from 'expo-router';
// import { SafeAreaView, StatusBar, Platform } from 'react-native';
// import { initializeCategoryDatabase, initializeIncomeDatabase, initializeExpenseDatabase, initiazeProfileDatabase } from './db';

// export default function RootLayout() {
//   useEffect(() => {
//     initializeCategoryDatabase();
//     initializeIncomeDatabase(); 
//     initializeExpenseDatabase();
//     initiazeProfileDatabase();
//   }, []);

//   return (
//     <SafeAreaView style={{ flex: 1, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 }}>
//       <StatusBar backgroundColor="#66bb6a" barStyle="light-content" />
//       <Stack initialRouteName="LoginScreen">
//         <Stack.Screen name="LoginScreen" options={{ headerShown: false }} />
//         <Stack.Screen name="SignupScreen" options={{ title: 'Sign Up', headerShown: true }} />
//         <Stack.Screen name="index" options={{ headerShown: false }} />
//              </Stack>
//     </SafeAreaView>
//   );
// }
