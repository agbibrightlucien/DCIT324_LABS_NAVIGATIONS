import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const dummyAnnouncements = [
  {
    id: '1',
    title: 'Semester Mid-Term Examinations Schedule',
    date: '2026-07-25',
    text: 'Mid-term examinations will commence on August 10th. Please check your student portal for timetables.',
  },
  {
    id: '2',
    title: 'Library Extended Opening Hours',
    date: '2026-07-22',
    text: 'The Balme Library will remain open 24/7 during the exam preparation period.',
  },
  {
    id: '3',
    title: 'Campus Hackathon 2026 Registration Open',
    date: '2026-07-20',
    text: 'Register your team for the annual Department of Computer Science Hackathon before July 30th.',
  },
  {
    id: '4',
    title: 'Maintenance Notice: Student Portal',
    date: '2026-07-18',
    text: 'System maintenance scheduled for midnight Sunday. Expect brief downtime.',
  },
  {
    id: '5',
    title: 'Guest Lecture: AI in Modern Healthcare',
    date: '2026-07-15',
    text: 'Join us at the Great Hall this Friday at 2:00 PM for an inspiring talk by Dr. Mensah.',
  },
];

export default function AnnouncementsScreen() {
  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>Announcements</Text>
      {dummyAnnouncements.map((item) => (
        <View key={item.id} style={{ marginBottom: 20 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{item.title}</Text>
          <Text style={{ color: '#666', marginBottom: 4 }}>{item.date}</Text>
          <Text>{item.text}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
