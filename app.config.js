/** @type {import('expo/config').ExpoConfig} */
const config = {
  expo: {
    name: "ExpenseIt",                 // your app name
    slug: "expenseit",                 // usually same as folder name
    version: "1.0.0",                  // app version
    scheme: "expenseit",               // required for Linking
    platforms: ["android", "ios"],     // platforms you want to build
    android: {
      package: "com.yourname.expenseit" // must be unique (reverse domain style)
    },
    extra: {
      eas: {
        projectId: "ef1c441d-d7f3-44c9-9425-50711765e870", // 👈 added from your error log
      },
    },
  },
};

export default config;
