// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ActivityIndicator,
//   Linking
// } from 'react-native';
// import { useNavigation } from 'expo-router';

// export default function ContactUs() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');
//   const [loading, setLoading] = useState(false);
//   const navigation=useNavigation();

//   const handleSubmit = () => {
//     if (!name || !email || !message) {
//       Alert.alert('Error', 'Please fill in all fields.');
//       return;
//     }

//     setLoading(true);

//     // Simulate sending message
//     setTimeout(() => {
//       setLoading(false);
//       Alert.alert('Success', 'Your message has been sent!');
//       setName('');
//       setEmail('');
//       setMessage('');
//     }, 2000);
//   };

//   return (
//     <View style={styles.container}>
//     <Text style={styles.title}>Contact Us</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Your Name"
//         placeholderTextColor="#a9a9a9"
//         value={name}
//         onChangeText={setName}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Your Email"
//         placeholderTextColor="#a9a9a9"
//         value={email}
//         onChangeText={setEmail}
//         keyboardType="email-address"
//       />

//       <TextInput
//         style={[styles.input, styles.textArea]}
//         placeholder="Your Message"
//         placeholderTextColor="#a9a9a9"
//         value={message}
//         onChangeText={setMessage}
//         multiline
//         numberOfLines={4}
//       />

//       {loading ? (
//         <ActivityIndicator size="large" color="#ff3366" />
//       ) : (
//         <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//           <Text style={styles.submitButtonText}>Send Message</Text>
//         </TouchableOpacity>
//       )}

//       {/* Contact Info */}
//       <View style={styles.contactInfo}>
//         <Text style={styles.infoTitle}>Our Address</Text>
//         <Text style={styles.infoText}>123 Kakeibo Street, Budget City, Economyland 45678</Text>

//         <Text style={styles.infoTitle}>Email Us</Text>
//         <Text
//           style={[styles.infoText, styles.linkText]}
//           onPress={() => Linking.openURL('mailto:imthiyasimthiyas692@gmail.com')}
//         >
//           imthiyasimthiyas692@gmail.com
//         </Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 30,
//     backgroundColor: '#f5f5f5',
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#333',
//     textAlign: 'center',
//     marginBottom: 30,
//   },
//   input: {
//     height: 50,
//     backgroundColor: '#fff',
//     borderRadius: 25,
//     paddingLeft: 15,
//     marginBottom: 20,
//   },
//   textArea: {
//     height: 120,
//     paddingTop: 15,
//     textAlignVertical: 'top',
//   },
//   submitButton: {
//     backgroundColor: '#2563eb',//'#ff3366',
//     borderRadius: 25,
//     height: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 20,
//   },
//   submitButtonText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   contactInfo: {
//     marginTop: 40,
//     paddingTop: 20,
//     borderTopWidth: 1,
//     borderTopColor: '#ddd',
//   },
//   infoTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 5,
//   },
//   infoText: {
//     fontSize: 16,
//     color: '#555',
//     marginBottom: 15,
//   },
//   linkText: {
//     color: '#2563eb',//'#ff3366',
//     textDecorationLine: 'underline',
//   },
// });

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Linking,
  BackHandler
} from 'react-native';
import * as MailComposer from 'expo-mail-composer';

export default function ContactUs() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isComposing, setIsComposing] = useState(false);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (isComposing) {
          // If composing is in progress, prevent default back action
          Alert.alert(
            'Cancel Sending',
            'Are you sure you want to cancel sending the message?',
            [
              {
                text: 'No',
                style: 'cancel'
              },
              {
                text: 'Yes',
                onPress: () => {
                  setIsComposing(false);
                  setLoading(false);
                  // You may need to navigate back manually here
                  // depending on your navigation setup
                }
              }
            ]
          );
          return true; // Prevent default back action
        }
        return false; // Allow default back action
      }
    );

    return () => backHandler.remove();
  }, [isComposing]);

  const handleSubmit = async () => {
    if (!name || !email || !message) {
      Alert.alert('Error', 'Please fill in all fields.');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return;
    }

    setLoading(true);
    setIsComposing(true);

    try {
      // Check if MailComposer is available
      const isAvailable = await MailComposer.isAvailableAsync();
      
      if (!isAvailable) {
        // Fallback: Open default email app with pre-filled content
        const subject = `Contact Us Message from ${name}`;
        const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
        const mailUrl = `mailto:daasoftitsolutions@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
        await Linking.openURL(mailUrl);
      } else {
        // Use MailComposer to send email within the app
        await MailComposer.composeAsync({
          recipients: ['daasoftitsolutions@gmail.com'],
          subject: `Contact Us Message from ${name}`,
          body: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
          isHtml: false,
        });
      }

      // Show success alert only when message is prepared for sending
      Alert.alert('Success', 'Your message has been prepared for sending!');
      setName('');
      setEmail('');
      setMessage('');
      
    } catch (error) {
      console.error('Error sending email:', error);
    } finally {
      setLoading(false);
      setIsComposing(false);
    }
  };

  const handleEmailPress = () => {
    Linking.openURL('mailto:daasoftitsolutions@gmail.com');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>

      <TextInput
        style={styles.input}
        placeholder="Your Name"
        placeholderTextColor="#a9a9a9"
        value={name}
        onChangeText={setName}
        returnKeyType="next"
        editable={!loading}
      />

      <TextInput
        style={styles.input}
        placeholder="Your Email"
        placeholderTextColor="#a9a9a9"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        returnKeyType="next"
        editable={!loading}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Your Message"
        placeholderTextColor="#a9a9a9"
        value={message}
        onChangeText={setMessage}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        returnKeyType="send"
        onSubmitEditing={handleSubmit}
        editable={!loading}
      />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={styles.loadingText}>Preparing your message...</Text>
          <Text style={styles.cancelNote}>Press back button to cancel</Text>
        </View>
      ) : (
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Send Message</Text>
        </TouchableOpacity>
      )}

      {/* Contact Info */}
      <View style={styles.contactInfo}>
        <Text style={styles.infoTitle}>Our Address</Text>
        <Text style={styles.infoText}>123 Kakeibo Street, Budget City, Economyland 45678</Text>

        <Text style={styles.infoTitle}>Email Us</Text>
        <Text
          style={[styles.infoText, styles.linkText]}
          onPress={handleEmailPress}
        >
          daasoftitsolutions@gmail.com
        </Text>

        <Text style={styles.note}>
          Note: This will open your email app with the message pre-filled. You need to manually send it.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
  },
  input: {
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  textArea: {
    height: 120,
    paddingTop: 15,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#2563eb',
    borderRadius: 10,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  contactInfo: {
    marginTop: 40,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 15,
  },
  linkText: {
    color: '#2563eb',
    textDecorationLine: 'underline',
  },
  note: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    marginTop: 10,
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  cancelNote: {
    marginTop: 5,
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
});

// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ActivityIndicator,
//   Linking,
//   Platform
// } from 'react-native';
// import * as MailComposer from 'expo-mail-composer';

// export default function ContactUs() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async () => {
//     if (!name || !email || !message) {
//       Alert.alert('Error', 'Please fill in all fields.');
//       return;
//     }

//     // Basic email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       Alert.alert('Error', 'Please enter a valid email address.');
//       return;
//     }

//     setLoading(true);

//     try {
//       // Check if MailComposer is available
//       const isAvailable = await MailComposer.isAvailableAsync();
      
//       if (!isAvailable) {
//         // Fallback: Open default email app with pre-filled content
//         const subject = `Contact Us Message from ${name}`;
//         const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
//         const mailUrl = `mailto:daasoftitsolutions@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        
//         await Linking.openURL(mailUrl);
//       } else {
//         // Use MailComposer to send email within the app
//         await MailComposer.composeAsync({
//           recipients: ['daasoftitsolutions@gmail.com'],
//           subject: `Contact Us Message from ${name}`,
//           body: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
//           isHtml: false,
//         });
//       }

//       Alert.alert('Success', 'Your message has been prepared for sending!');
//       setName('');
//       setEmail('');
//       setMessage('');
      
//     } catch (error) {
//       console.error('Error sending email:', error);
//       Alert.alert('Error', 'Failed to send email. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleEmailPress = () => {
//     Linking.openURL('mailto:daasoftitsolutions@gmail.com');
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Contact Us</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Your Name"
//         placeholderTextColor="#a9a9a9"
//         value={name}
//         onChangeText={setName}
//         returnKeyType="next"
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Your Email"
//         placeholderTextColor="#a9a9a9"
//         value={email}
//         onChangeText={setEmail}
//         keyboardType="email-address"
//         autoCapitalize="none"
//         returnKeyType="next"
//       />

//       <TextInput
//         style={[styles.input, styles.textArea]}
//         placeholder="Your Message"
//         placeholderTextColor="#a9a9a9"
//         value={message}
//         onChangeText={setMessage}
//         multiline
//         numberOfLines={4}
//         textAlignVertical="top"
//         returnKeyType="send"
//         onSubmitEditing={handleSubmit}
//       />

//       {loading ? (
//         <ActivityIndicator size="large" color="#2563eb" />
//       ) : (
//         <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//           <Text style={styles.submitButtonText}>Send Message</Text>
//         </TouchableOpacity>
//       )}

//       {/* Contact Info */}
//       <View style={styles.contactInfo}>
//         <Text style={styles.infoTitle}>Our Address</Text>
//         <Text style={styles.infoText}>123 Kakeibo Street, Budget City, Economyland 45678</Text>

//         <Text style={styles.infoTitle}>Email Us</Text>
//         <Text
//           style={[styles.infoText, styles.linkText]}
//           onPress={handleEmailPress}
//         >
//           daasoftitsolutions@gmail.com
//         </Text>

//         <Text style={styles.note}>
//           Note: This will open your email app with the message pre-filled. You need to manually send it.
//         </Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 30,
//     backgroundColor: '#f5f5f5',
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#333',
//     textAlign: 'center',
//     marginBottom: 30,
//   },
//   input: {
//     height: 50,
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     fontSize: 16,
//   },
//   textArea: {
//     height: 120,
//     paddingTop: 15,
//     textAlignVertical: 'top',
//   },
//   submitButton: {
//     backgroundColor: '#2563eb',
//     borderRadius: 10,
//     height: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   submitButtonText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   contactInfo: {
//     marginTop: 40,
//     paddingTop: 20,
//     borderTopWidth: 1,
//     borderTopColor: '#ddd',
//   },
//   infoTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 5,
//   },
//   infoText: {
//     fontSize: 16,
//     color: '#555',
//     marginBottom: 15,
//   },
//   linkText: {
//     color: '#2563eb',
//     textDecorationLine: 'underline',
//   },
//   note: {
//     fontSize: 12,
//     color: '#666',
//     fontStyle: 'italic',
//     marginTop: 10,
//     textAlign: 'center',
//   },
// });




// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ActivityIndicator,
//   Linking
// } from 'react-native';
// import emailjs from '@emailjs/react-native';

// export default function ContactUs() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');
//   const [loading, setLoading] = useState(false);

//   // Initialize EmailJS (you need to get these from EmailJS dashboard)
//   const EMAILJS_SERVICE_ID = 'your_service_id';
//   const EMAILJS_TEMPLATE_ID = 'your_template_id';
//   const EMAILJS_PUBLIC_KEY = 'your_public_key';

//   const handleSubmit = async () => {
//     if (!name || !email || !message) {
//       Alert.alert('Error', 'Please fill in all fields.');
//       return;
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       Alert.alert('Error', 'Please enter a valid email address.');
//       return;
//     }

//     setLoading(true);

//     try {
//       // Initialize EmailJS
//       emailjs.init(EMAILJS_PUBLIC_KEY);

//       // Send email directly
//       const response = await emailjs.send(
//         EMAILJS_SERVICE_ID,
//         EMAILJS_TEMPLATE_ID,
//         {
//           from_name: name,
//           from_email: email,
//           message: message,
//           to_email: 'imthiyasimthiyas692@gmail.com',
//           subject: `Contact Us Message from ${name}`
//         }
//       );

//       if (response.status === 200) {
//         Alert.alert('Success', 'Your message has been sent successfully!');
//         setName('');
//         setEmail('');
//         setMessage('');
//       } else {
//         throw new Error('Failed to send email');
//       }

//     } catch (error) {
//       console.error('EmailJS Error:', error);
//       Alert.alert(
//         'Error', 
//         'Failed to send email. Please try again or contact us directly at imthiyasimthiyas692@gmail.com'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Contact Us</Text>

//       <TextInput
//         style={styles.input}
//         placeholder="Your Name"
//         placeholderTextColor="#a9a9a9"
//         value={name}
//         onChangeText={setName}
//       />

//       <TextInput
//         style={styles.input}
//         placeholder="Your Email"
//         placeholderTextColor="#a9a9a9"
//         value={email}
//         onChangeText={setEmail}
//         keyboardType="email-address"
//         autoCapitalize="none"
//       />

//       <TextInput
//         style={[styles.input, styles.textArea]}
//         placeholder="Your Message"
//         placeholderTextColor="#a9a9a9"
//         value={message}
//         onChangeText={setMessage}
//         multiline
//         numberOfLines={4}
//       />

//       {loading ? (
//         <ActivityIndicator size="large" color="#2563eb" />
//       ) : (
//         <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//           <Text style={styles.submitButtonText}>Send Message</Text>
//         </TouchableOpacity>
//       )}

//       <View style={styles.contactInfo}>
//         <Text style={styles.infoTitle}>Direct Email</Text>
//         <Text
//           style={[styles.infoText, styles.linkText]}
//           onPress={() => Linking.openURL('mailto:imthiyasimthiyas692@gmail.com')}
//         >
//           imthiyasimthiyas692@gmail.com
//         </Text>
//       </View>
//     </View>
//   );
// }

// //Styles remain the same...
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 30,
//     backgroundColor: '#f5f5f5',
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#333',
//     textAlign: 'center',
//     marginBottom: 30,
//   },
//   input: {
//     height: 50,
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     paddingHorizontal: 15,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: '#ddd',
//     fontSize: 16,
//   },
//   textArea: {
//     height: 120,
//     paddingTop: 15,
//     textAlignVertical: 'top',
//   },
//   submitButton: {
//     backgroundColor: '#2563eb',
//     borderRadius: 10,
//     height: 50,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   submitButtonText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   contactInfo: {
//     marginTop: 40,
//     paddingTop: 20,
//     borderTopWidth: 1,
//     borderTopColor: '#ddd',
//   },
//   infoTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#333',
//     marginBottom: 5,
//   },
//   infoText: {
//     fontSize: 16,
//     color: '#555',
//     marginBottom: 15,
//   },
//   linkText: {
//     color: '#2563eb',
//     textDecorationLine: 'underline',
//   },
//   note: {
//     fontSize: 12,
//     color: '#666',
//     fontStyle: 'italic',
//     marginTop: 10,
//     textAlign: 'center',
//   },
// });

