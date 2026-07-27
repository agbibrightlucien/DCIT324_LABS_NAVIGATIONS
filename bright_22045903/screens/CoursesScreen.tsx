import React from 'react';
import { View, Text, ScrollView } from 'react-native';

const courses = [
  { code: 'DCIT 324', title: 'Mobile Application Development', credits: 3 },
  { code: 'DCIT 301', title: 'Operating Systems', credits: 3 },
  { code: 'DCIT 303', title: 'Computer Networks', credits: 3 },
  { code: 'DCIT 305', title: 'Database Fundamentals', credits: 3 },
  { code: 'DCIT 313', title: 'Introduction to Software Engineering', credits: 3 },
];

export default function CoursesScreen() {
  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>Enrolled Courses</Text>
      {courses.map((course) => (
        <View key={course.code} style={{ marginBottom: 15 }}>
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{course.code}: {course.title}</Text>
          <Text style={{ color: '#666' }}>Credit Hours: {course.credits}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
