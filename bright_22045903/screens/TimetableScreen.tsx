import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const timetable = [
  { id: '1', day: 'Monday', time: '09:00 AM - 11:00 AM', course: 'DCIT 324 (Mobile App Dev)', venue: 'NNB Lab 1' },
  { id: '2', day: 'Tuesday', time: '11:30 AM - 01:30 PM', course: 'DCIT 301 (Operating Systems)', venue: 'Math Dept Room 05' },
  { id: '3', day: 'Wednesday', time: '02:00 PM - 04:00 PM', course: 'DCIT 303 (Computer Networks)', venue: 'JQB 09' },
  { id: '4', day: 'Thursday', time: '10:00 AM - 12:00 PM', course: 'DCIT 305 (Database Fundamentals)', venue: 'NNB Room 2' },
  { id: '5', day: 'Friday', time: '01:00 PM - 03:00 PM', course: 'DCIT 313 (Software Engineering)', venue: 'CS Lab 2' },
];

export default function TimetableScreen() {
  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>Class Timetable</Text>
      {timetable.map((item) => (
        <View key={item.id} style={{ marginBottom: 15 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{item.course}</Text>
          <Text style={{ color: '#333' }}>{item.day} | {item.time}</Text>
          <Text style={{ color: '#666' }}>Venue: {item.venue}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
