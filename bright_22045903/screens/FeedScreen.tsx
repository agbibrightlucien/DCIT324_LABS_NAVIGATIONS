import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';

const events = [
  {
    id: '1',
    title: 'SRC General Meeting',
    date: '2026-08-01',
    description: 'Annual general meeting for all undergraduate students to discuss campus welfare and events.',
  },
  {
    id: '2',
    title: 'Career Fair 2026',
    date: '2026-08-05',
    description: 'Meet top tech companies and recruiters at the Cedi Conference Centre.',
  },
  {
    id: '3',
    title: 'Inter-Hall Sports Tournament',
    date: '2026-08-12',
    description: 'Cheer for your hall at the Ajax Park. Events include football, basketball, and athletics.',
  },
  {
    id: '4',
    title: 'Cybersecurity Workshop',
    date: '2026-08-18',
    description: 'Hands-on practical session on network security and ethical hacking fundamentals.',
  },
  {
    id: '5',
    title: 'UG Music & Arts Festival',
    date: '2026-08-25',
    description: 'A celebration of student talent featuring music performances, art exhibitions, and food stalls.',
  },
];

export default function FeedScreen({ navigation }: any) {
  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>Campus News & Events</Text>
      {events.map((event) => (
        <TouchableOpacity
          key={event.id}
          style={{ marginBottom: 15, padding: 10, borderWidth: 1, borderColor: '#ddd' }}
          onPress={() => navigation.navigate('EventDetails', { event })}
        >
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{event.title}</Text>
          <Text style={{ color: '#666', marginTop: 4 }}>Date: {event.date}</Text>
          <Text style={{ color: '#0066cc', marginTop: 4 }}>Tap for details {"->"}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
