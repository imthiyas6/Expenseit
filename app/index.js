import React,{useState,useEffect} from 'react';
import { View, Text, SafeAreaView, StyleSheet, Image,TouchableOpacity } from 'react-native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
//import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';


// Import screens
import CategoryScreen from './category';
import IncomeScreen from './IncomeScreen';
import ExpenseScreen from './ExpenseScreen';
import ReportScreen from './ReportScreen';
import Kakeibo from './KakeiboDashboard';
import LoginScreen from './LoginScreen';
import SignupScreen from './SignupScreen';
import ProfileScreen from'./Profile';
import ContactUs from './Contactus';
import Logout from './Logout';
import Policy from './Policy'
//import { ScrollView } from 'react-native-gesture-handler';

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();


// Custom Drawer Content to include profile information
function CustomDrawerContent(props) {
   const [profileImage, setProfileImage] = useState('https://i.pravatar.cc/150?img=12');
  const [username, setUsername] = useState('');
  

  const [isExistingProfile, setIsExistingProfile] = useState(true);
  

  // Load saved profile data from AsyncStorage when drawer mounts
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const storedData = await AsyncStorage.getItem('userProfile'); //  Correct key
        if (storedData) {
          const profile = JSON.parse(storedData);
          if (profile.username) setUsername(profile.username);
          if (profile.profileImage) setProfileImage(profile.profileImage);
          setIsExistingProfile(true);
        }
      } catch (error) {
        console.log('Error loading profile:', error);
      }
    };

    loadProfile();
  },);

  const pickImage = async () => {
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

    if (!result.cancelled && result.assets?.length > 0) {
      const newUri = result.assets[0].uri;
      setProfileImage(newUri);

      // Save new image back to AsyncStorage
      const updatedProfile = { profileImage: newUri, username };
      await AsyncStorage.setItem('userProfile', JSON.stringify(updatedProfile));
    }
  };
  return (
    <SafeAreaView style={styles.drawerContainer}>
       <View style={styles.profileContainer}>
        <TouchableOpacity onPress={pickImage}>
          <Image
            source={{ uri: profileImage }}
            style={styles.avatar}
          />
        </TouchableOpacity>
        <Text style={styles.profileName}>Hello {username || 'Guest'}</Text>
       </View>
       
       
      <DrawerContentScrollView {...props}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
    </SafeAreaView>
  );
}

// Drawer Navigator for the main app screens like Income, Expense, Dashboard, etc.
function DrawerScreens() {
  return (
   
    <Drawer.Navigator
      initialRouteName="MainApp"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerStyle: styles.drawer,
        headerShown: false,
        drawerLabelStyle: styles.drawerLabel,
      }}
    >
      <Drawer.Screen
        name="Dashboard"
        component={Kakeibo}
        options={{
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="view-dashboard" color={color} size={20} />
          ),
        }}
      />
     <Drawer.Screen
  name="Add Income"
  //  any component; it will never render because we cancel the press
  component={Kakeibo}

  //  intercept the tap
  listeners={({ navigation }) => ({
    drawerItemPress: (e) => {
      e.preventDefault();                   // stop drawer from navigating
      navigation.navigate('MainApp', {      // jump to Bottom‑Tab navigator
        screen: 'Income',                   // ...and activate the Income tab
      });
      navigation.closeDrawer();             // hide the drawer
    },
  })}

  options={{
    drawerIcon: ({ color }) => (
      <MaterialCommunityIcons name="cash" color={color} size={20} />
    ),
  }}
/>

      {/* <Drawer.Screen
        name="Add Category"
        component={CategoryScreen}
        options={{
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="shape-outline" color={color} size={20} />
          ),
        }}
      /> */}
      <Drawer.Screen
      name="Add Category"
      component={Kakeibo }

      listeners={({navigation}) => ({
        drawerItemPress : (e) => {
          e.preventDefault();
        navigation.navigate('MainApp',{
          screen:'Category',
        });
        navigation.closeDrawer();
        }
      })}
      options={{
        drawerIcon:({color}) => (
          <MaterialCommunityIcons name='shape-outline' color={color} size={20}/>
        ),
      }}
      />
      <Drawer.Screen
     name=' Add Expense'
     component={Kakeibo}
     listeners={({navigation}) =>({
      drawerItemPress: (e) => {
        e.preventDefault();
        navigation.navigate('MainApp',{
          screen:'Expense',
        });
        navigation.closeDrawer();
      }
     })}
     options={{
      drawerIcon:({color}) => (
            <MaterialCommunityIcons name="wallet" color={color} size={20}/>
          ),
        }}
      />
      <Drawer.Screen
        name="Reports"
        component={ReportScreen}
        options={{
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="chart-box" color={color} size={19} />
          ),
        }}
      />
     
       
         <Drawer.Screen
        name="Profile"
        component={Kakeibo}
        listeners={({navigation}) =>({
          drawerItemPress: (e) => {
            e.preventDefault();
            navigation.navigate('MainApp',{
              screen:'Profile',
            });
            navigation.closeDrawer();
          },
        })}
        options={{
          drawerIcon: ({ color }) => (
           <MaterialCommunityIcons name="account-outline" color={color} size={20} />
            ),
        }}
        />
         <Drawer.Screen
        name="Policy"
        component={Policy}
        options={{
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="file-document-outline" color={color} size={20} />//shield-check,file-document
          ),
        }}
        />
        {/* <Drawer.Screen
        name='Policy'
        component={KakeiboDashboard}
        listeners={({navigation}) =>
        ({
          drawerItemPress:(e) => {
            e.preventDefault();
            navigation.navigate('MainApp',{
              screen:'Policy',
            });
              navigation.closeDrawer();
          }
        })}
        options={{
          drawerIcon:({color}) =>
            <MaterialCommunityIcons name='file-document-outline' color={color} size={20}/>
        }}
         /> */}
         <Drawer.Screen
        name="Settings"
        component={Kakeibo}
        options={{
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="cog" color={color} size={20} />
          ),
        }}
      />
      
      
         {/* <Drawer.Screen
        name="Delete Account"
        component={Kakeibo}
        options={{
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="cog" color={color} size={20} />
          ),
        }}
      /> */}

     <Drawer.Screen
        name="Contact US"
        component={ContactUs}
        options={{
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="account-box" color={color} size={20} />
          ),
        }}
      />
         <Drawer.Screen
        name="Logout"
        component={Logout}
        options={{
          drawerIcon: ({ color }) => (
            <MaterialCommunityIcons name="logout-variant" color={color} size={20} />
          ),
          
        }}
      />
    </Drawer.Navigator>
  );
}

// Bottom Tab Navigator to include main app and other related screens
function BottomTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          switch (route.name) {
            case 'dashboard':
              iconName = 'view-dashboardvariant';
              
              break;
            case 'Category':
              iconName = 'shape-outline';
              break;
            case 'Expense':
              iconName = 'wallet';//cash,wallet
              break;
            case 'Income':
              iconName = 'cash';//'arrow-down-bold-circle';//'clipboard-list';
              break;

            case 'Profile':
              iconName = 'account-outline';
              break;
              
            default:
              iconName = 'view-dashboard';
          }

          return <MaterialCommunityIcons name={iconName} color={color} size={size} />;
        },
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabBarLabel,
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={DrawerScreens}/>
      <Tab.Screen name="Category" component={CategoryScreen} />
      <Tab.Screen name="Expense" component={ExpenseScreen} />
      <Tab.Screen name="Income" component={IncomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen}/>
      </Tab.Navigator>
      );
    }

// Stack Navigator to include Login, Signup, and MainApp (BottomTabs)
function AppNavigator() {
  return (

    
  
      <Stack.Navigator initialRouteName="LoginScreen">
        {/* Login and Signup Screens */}
        <Stack.Screen
          name="LoginScreen"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="SignupScreen"
          component={SignupScreen}
          options={{ title: 'Sign Up' }}
        />
        {/* Main App after Login/Signup */}
        <Stack.Screen
          name="MainApp"
          component={BottomTabs}  
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
  );
}

// Main App Component
export default function App() {
  return <AppNavigator />;
}

const styles = StyleSheet.create({
  // Your existing styles here...
  drawerContainer: {
    flex: 1,
    backgroundColor: '#fcf9f8ff',//'#FEECCE',
    //#FFCCCC  #FFCEEE #FEECCE
    paddingVertical:35,
    padding: 5,
    borderBottomWidth:0.5,
   // marginTop:1,
  },

  profileContainer: {
    alignItems: 'center',
    paddingVertical:24,
    padding: 1,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',//'#800000',
    paddingTop:1,
  },
  
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
  },
  textstyle:{
    textAlign:'left',
    color:'blue',
    marginTop:-3,
    fontSize:10,
    
  },
  profileName: {
    
    fontSize: 18,
    color:'#041a20ff',
    marginTop:3,
    fontWeight: '600',
  },

 avatar: {
    justifyContent: 'center',
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 2,
    borderColor: '#4e8cff',
    marginBottom: 5,
  },
  tabBar: {
    backgroundColor:'#fff',
    // backgroundColor: 'white'.'#FFEFD5',
    borderTopColor: '#ddd',
    borderTopWidth: 1,
    height: 50,
    paddingBottom: 1,
  },
  drawer: {
    backgroundColor: 'black',//'rgba(102, 187, 106, 0.8)',
    width: 240,
  },
  drawerLabel: {
    fontSize: 10,
    color: 'black',//'#800000',
    marginLeft: 0,
  },
  tabBar: {
    backgroundColor:'#fff',//'#173841ff',
    // backgroundColor: 'white'.'#FFEFD5',
    borderTopColor: '#ddd',
    borderTopWidth: 1,
    height: 50,
    paddingBottom: 1,
  },
  
  tabBarLabel: {
    fontSize: 10,
    fontWeight: 'bold',
   color:'gray',
   marginBottom: 1,
  },
});






// import React from 'react';
// import {
//   View,
//   Text,
//   SafeAreaView,
//   StyleSheet,
//   Image,
// } from 'react-native';
// import { NavigationContainer } from '@react-navigation/native';
// import {
//   createDrawerNavigator,
//   DrawerContentScrollView,
//   DrawerItemList,
// } from '@react-navigation/drawer';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

// // Screens
// import CategoryScreen from './category';
// import IncomeScreen from './IncomeScreen';
// import ExpenseScreen from './ExpenseScreen';
// import ReportScreen from './ReportScreen';
// import KakeiboDashboard from './KakeiboDashboard';
// import LoginScreen from './LoginScreen';
// import SignupScreen from './SignupScreen';
// import ProfileScreen from './Profile';
// import ContactUs from './Contactus';
// import Logout from './Logout';
// import Policy from './Policy';

// /* ---------- Drawer (no internal header text) ---------- */
// const Drawer = createDrawerNavigator();

// function CustomDrawerContent(props) {
//   return (
//     <SafeAreaView style={styles.drawerContainer}>
//       <View style={styles.profileContainer}>
//         <Image
//           source={require('../assets/images/favicon.png')}
//           style={styles.profileImage}
//         />
//         <Text style={styles.profileName}>Hello DAASoft TEAM</Text>
//         <Text style={styles.profileLocation}>Your Location</Text>
//       </View>
//       <DrawerContentScrollView {...props}>
//         <DrawerItemList {...props} />
//       </DrawerContentScrollView>
//     </SafeAreaView>
//   );
// }

// function DrawerScreens() {
//   return (
//     <Drawer.Navigator
//       initialRouteName="Dashboard"
//       drawerContent={(props) => <CustomDrawerContent {...props} />}
//       screenOptions={{
//         headerShown: false,            // 🚫 hide Drawer’s own header text
//         drawerStyle: styles.drawer,
//         drawerLabelStyle: styles.drawerLabel,
//       }}>
//       <Drawer.Screen
//         name="Dashboard"
//         component={KakeiboDashboard}
//         options={{
//           drawerIcon: ({ color }) => (
//             <MaterialCommunityIcons name="view-dashboard" color={color} size={20} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Add Income"
//         component={IncomeScreen}
//         options={{
//           drawerIcon: ({ color }) => (
//             <MaterialCommunityIcons name="cash" color={color} size={20} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Add Category"
//         component={CategoryScreen}
//         options={{
//           drawerIcon: ({ color }) => (
//             <MaterialCommunityIcons name="shape-outline" color={color} size={20} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Add Expense"
//         component={ExpenseScreen}
//         options={{
//           drawerIcon: ({ color }) => (
//             <MaterialCommunityIcons name="wallet" color={color} size={20} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Reports"
//         component={ReportScreen}
//         options={{
//           drawerIcon: ({ color }) => (
//             <MaterialCommunityIcons name="chart-box" color={color} size={19} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Profile"
//         component={ProfileScreen}
//         options={{
//           drawerIcon: ({ color }) => (
//             <MaterialCommunityIcons name="account-outline" color={color} size={20} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Policy"
//         component={Policy}
//         options={{
//           drawerIcon: ({ color }) => (
//             <MaterialCommunityIcons name="file-document-outline" color={color} size={20} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Settings"
//         component={KakeiboDashboard}
//         options={{
//           drawerIcon: ({ color }) => (
//             <MaterialCommunityIcons name="cog" color={color} size={20} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Contact US"
//         component={ContactUs}
//         options={{
//           drawerIcon: ({ color }) => (
//             <MaterialCommunityIcons name="account-box" color={color} size={20} />
//           ),
//         }}
//       />
//       <Drawer.Screen
//         name="Logout"
//         component={Logout}
//         options={{
//           drawerIcon: ({ color }) => (
//             <MaterialCommunityIcons name="logout-variant" color={color} size={20} />
//           ),
//         }}
//       />
//     </Drawer.Navigator>
//   );
// }

// /* ---------- Stacks for the other tabs (header visible) ---------- */
// const makeStack = (label, Component) => {
//   const Stack = createNativeStackNavigator();
//   return () => (
//     <Stack.Navigator screenOptions={{ headerBackTitle: 'Back' }}>
//       <Stack.Screen name={label} component={Component} />
//     </Stack.Navigator>
//   );
// };

// const CategoryStack = makeStack('Add Category', CategoryScreen);
// const ExpenseStack  = makeStack('Add Expense',  ExpenseScreen);
// const IncomeStack   = makeStack('Add Income',   IncomeScreen);
// const ProfileStack  = makeStack('Profile',  ProfileScreen);

// /* ---------- Dashboard stack (header hidden) ---------- */
// const DashboardStack = () => {
//   const Stack = createNativeStackNavigator();
//   return (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       <Stack.Screen name="DrawerRoot" component={DrawerScreens} />
//     </Stack.Navigator>
//   );
// };

// /* ---------- Bottom tabs ---------- */
// const Tab = createBottomTabNavigator();

// function BottomTabs() {
//   return (
//     <Tab.Navigator
//       initialRouteName="Dashboard"
//       screenOptions={({ route }) => ({
//         tabBarIcon: ({ color, size }) => {
//           const icons = {
//             Dashboard: 'view-dashboard',
//             Category: 'shape-outline',
//             Expense: 'wallet',
//             Income: 'cash',
//             Profile: 'account-outline',
//           };
//           return (
//             <MaterialCommunityIcons name={icons[route.name]} color={color} size={size} />
//           );
//         },
//         headerShown: false,
//         tabBarStyle: styles.tabBar,
//         tabBarLabelStyle: styles.tabBarLabel,
//       })}>
//       <Tab.Screen name="Dashboard" component={DashboardStack} />
//       <Tab.Screen name="Category"  component={CategoryStack} />
//       <Tab.Screen name="Expense"   component={ExpenseStack} />
//       <Tab.Screen name="Income"    component={IncomeStack} />
//       <Tab.Screen name="Profile"   component={ProfileStack} />
//     </Tab.Navigator>
//   );
// }

// /* ---------- Root stack (Login → MainApp) ---------- */
// const RootStack = createNativeStackNavigator();

// function AppNavigator() {
//   return (
//     <RootStack.Navigator initialRouteName="LoginScreen">
//       <RootStack.Screen name="LoginScreen" component={LoginScreen} options={{ headerShown: false }} />
//       <RootStack.Screen name="SignupScreen" component={SignupScreen} options={{ title: 'Sign Up' }} />
//       <RootStack.Screen name="MainApp" component={BottomTabs} options={{ headerShown: false }} />
//     </RootStack.Navigator>
//   );
// }

// /* ---------- App root ---------- */
// export default function App() {
//   return (
//     <NavigationContainer independent>
//       <AppNavigator />
//     </NavigationContainer>
//   );
// }

// /* ---------- Styles ---------- */
// const styles = StyleSheet.create({
//   drawerContainer: { flex: 1, backgroundColor: '#ccc', paddingVertical: 24, padding: 5 },
//   profileContainer: { alignItems: 'center', paddingVertical: 24, padding: 5, borderBottomWidth: 1, borderBottomColor: '#ddd' },
//   profileImage: { width: 80, height: 80, borderRadius: 40, marginBottom: 8 },
//   profileName: { fontSize: 18, color: 'black', fontWeight: '600', marginTop: 12 },
//   profileLocation: { fontSize: 14, color: 'black' },
//   drawer: { backgroundColor: 'black', width: 240 },
//   drawerLabel: { fontSize: 10, color: 'black', marginLeft: 0 },
//   tabBar: { backgroundColor: '#fff', borderTopColor: '#ddd', borderTopWidth: 1, height: 50 },
//   tabBarLabel: { fontSize: 10, fontWeight: 'bold', color: 'gray', marginBottom: 1 },
// });
