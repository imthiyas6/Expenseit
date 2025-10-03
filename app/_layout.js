import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { SafeAreaView, StatusBar, Platform } from 'react-native';
import { initializeCategoryDatabase, initializeIncomeDatabase, initializeExpenseDatabase, initializeProfileDatabase } from './db';

export default function RootLayout() {
  useEffect(() => {
    initializeCategoryDatabase();
    initializeIncomeDatabase(); 
    initializeExpenseDatabase();
    initializeProfileDatabase();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 }}>
      <StatusBar backgroundColor="#66bb6a" barStyle="light-content" />
      <Stack initialRouteName="LoginScreen">
        <Stack.Screen name="LoginScreen" options={{ headerShown: false }} />
       <Stack.Screen name="PasswordResetScreen"/>
        <Stack.Screen name="SignupScreen" options={{ title: 'Sign Up', headerShown: true }} />
        <Stack.Screen name="index" options={{ headerShown: false }} />
        
        <Stack.Screen name="category" />
        <Stack.Screen name="IncomeScreen" />
        <Stack.Screen name="ExpenseScreen" />
        <Stack.Screen name="ReportScreen" />
        <Stack.Screen name="Profile" /> {/* ✅ No `component` prop here */}
         <Stack.Screen name="Logout" /> 
         <Stack.Screen name="Policy" /> 

      </Stack>
    </SafeAreaView>
  );
}

// import React, { useEffect } from 'react';
// import { Stack } from 'expo-router';
// import { StatusBar } from 'react-native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import {
//   initializeCategoryDatabase,
//   initializeIncomeDatabase,
//   initializeExpenseDatabase,
//   initializeProfileDatabase, // ✅ fixed typo
// } from './db';

// export default function RootLayout() {
//   useEffect(() => {
//     initializeCategoryDatabase();
//     initializeIncomeDatabase();
//     initializeExpenseDatabase();
//     initializeProfileDatabase(); // ✅ correct function
//   }, []);

//   return (
//     <SafeAreaProvider>
//       {/* ✅ Handles safe area automatically on iOS & Android */}
//       <StatusBar backgroundColor="#66bb6a" barStyle="light-content" />
//       <Stack initialRouteName="LoginScreen">
//         <Stack.Screen name="LoginScreen" options={{ headerShown: false }} />
//         <Stack.Screen name="SignupScreen" options={{ title: 'Sign Up', headerShown: true }} />
//         <Stack.Screen name="index" options={{ headerShown: false }} />
//         <Stack.Screen name="category" />
//         <Stack.Screen name="IncomeScreen" />
//         <Stack.Screen name="ExpenseScreen" />
//         <Stack.Screen name="ReportScreen" />
//         <Stack.Screen name="Profile" />
//         <Stack.Screen name="Logout" />
//         <Stack.Screen name="Policy" />
//       </Stack>
//     </SafeAreaProvider>
//   );
// }
