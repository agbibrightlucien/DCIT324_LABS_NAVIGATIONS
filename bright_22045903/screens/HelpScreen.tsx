import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const faqs = [
  {
    q: 'How do I update my profile details?',
    a: 'Navigate to the Profile tab under Dashboard, then click "Edit Profile" to modify your details.',
  },
  {
    q: 'Where can I find my course timetable?',
    a: 'You can access your daily class schedules under the Timetable tab in the Dashboard.',
  },
  {
    q: 'Who do I contact for academic issues?',
    a: 'Please reach out to your department coordinator or student advisor via the academic portal.',
  },
];

export default function HelpScreen() {
  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>Help & Support</Text>
      {faqs.map((faq, index) => (
        <View key={index} style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 5 }}>Q: {faq.q}</Text>
          <Text style={{ fontSize: 14 }}>A: {faq.a}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
