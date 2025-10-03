import React from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from 'expo-router';
const policyText = `
Last updated: 27 June 2025

1. Introduction
   Your privacy is important to us. …

2. Data We Collect
   We collect only the information…

3. How We Use Data
   We use your data to improve the service…

4. Your Choices
   • You can request deletion…

5. Contact
   Reach us at support@example.com
`;

const Policy = () => (
  <LinearGradient
    colors={['#f5f7fa', '#e2e6ee']}
    style={styles.container}
  >
    <StatusBar barStyle="dark-content" />
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>Privacy&nbsp;&amp;&nbsp;Policy</Text>
      {policyText.trim().split('\n\n').map((para, idx) => (
        <Text key={idx} style={styles.paragraph}>
          {para}
        </Text>
      ))}
    </ScrollView>
  </LinearGradient>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 56,
  },
  heading: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
    color: '#1e1e1e',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 18,
    color: '#333',
  },
});

export default Policy;
