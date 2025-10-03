// // firebaseConfig.js
// import { initializeApp, getApps, getApp } from "firebase/app";
// import {
//   initializeAuth,
//   getReactNativePersistence,
//   getAuth,
// } from "firebase/auth";
// import AsyncStorage from "@react-native-async-storage/async-storage";

// // Firebase config
// const firebaseConfig = {
//   apiKey: "AIzaSyA8ArIw5SUld1JR8xQWsyV0W8XtpgRQcYU",
//   authDomain: "expenseit-c7e6a.firebaseapp.com",
//   projectId: "expenseit-c7e6a",
//   storageBucket: "expenseit-c7e6a.appspot.com",
//   messagingSenderId: "733562509672",
//   appId: "1:733562509672:web:cdfc2ae87ee895705f5edd",
// };

// // ✅ Ensure app is only initialized once
// const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// // ✅ Ensure auth is initialized once *with persistence*
// let auth;
// if (!getApps().length) {
//   // first init, so we can use initializeAuth
//   auth = initializeAuth(app, {
//     persistence: getReactNativePersistence(AsyncStorage),
//   });
// } else {
//   // app already initialized → reuse existing auth
//   auth = getAuth(app);
// }

// export { app, auth };


// // // firebaseConfig.js
// // import { initializeApp ,getApps } from "firebase/app";
// // import { initializeAuth,getReactNativePersistence } from "firebase/auth";
// // import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

// // // Your Firebase project configuration
// // const firebaseConfig = {
// //   apiKey: "AIzaSyA8ArIw5SUld1JR8xQWsyV0W8XtpgRQcYU",
// //   authDomain: "expenseit-c7e6a.firebaseapp.com",
// //   projectId: "expenseit-c7e6a",
// //   storageBucket: "expenseit-c7e6a.appspot.com", // fix typo: ".firebasestorage.app" → ".appspot.com"
// //   messagingSenderId: "733562509672",
// //   appId: "1:733562509672:web:cdfc2ae87ee895705f5edd",
// // };

// // // Initialize Firebase
// // const app = initializeApp(firebaseConfig);

// // // use persistence
// // const auth = initializeAuth(app, {
// //   persistence: getReactNativePersistence(ReactNativeAsyncStorage),
// // })
// // export { app, auth } ;



// // firebaseConfig.js
// import { initializeApp, getApps, getApp } from "firebase/app";
// import { initializeAuth, getReactNativePersistence, getAuth } from "firebase/auth";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { getFirestore } from "firebase/firestore";

// // Firebase config
// const firebaseConfig = {
//   apiKey: "AIzaSyA8ArIw5SUld1JR8xQWsyV0W8XtpgRQcYU",
//   authDomain: "expenseit-c7e6a.firebaseapp.com",
//   projectId: "expenseit-c7e6a",
//   storageBucket: "expenseit-c7e6a.appspot.com",
//   messagingSenderId: "733562509672",
//   appId: "1:733562509672:web:cdfc2ae87ee895705f5edd",
// };

// // Initialize app
// const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// // Initialize auth with persistence
// let auth;
// if (!getApps().length) {
//   auth = initializeAuth(app, {
//     persistence: getReactNativePersistence(AsyncStorage),
//   });
//  }
// // else {
// //   auth = getAuth(app);
// // }

// // ✅ Initialize Firestore
// const db = getFirestore(app);

// export { app, auth, db };


// firebaseConfig.js
import { initializeApp, getApps } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyA8ArIw5SUld1JR8xQWsyV0W8XtpgRQcYU",
  authDomain: "expenseit-c7e6a.firebaseapp.com",
  projectId: "expenseit-c7e6a",
  storageBucket: "expenseit-c7e6a.appspot.com",
  messagingSenderId: "733562509672",
  appId: "1:733562509672:web:cdfc2ae87ee895705f5edd",
};

// Initialize app (only once)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// ✅ Initialize Auth with AsyncStorage persistence (always use initializeAuth)
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Initialize Firestore
const db = getFirestore(app);

export { app, auth, db };
