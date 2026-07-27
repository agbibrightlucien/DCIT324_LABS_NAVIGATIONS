import React from 'react';
import { View, Text } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 15 }}>About Campus Connect</Text>
      <Text style={{ fontSize: 16, marginBottom: 25 }}>
        Campus Connect is a multi-screen mobile portal demonstrating nested navigation patterns in React Native.
      </Text>
      <Text style={{ fontSize: 16, fontWeight: '600' }}>Developer Information:</Text>
      <Text style={{ fontSize: 16 }}>Name: Bright</Text>
      <Text style={{ fontSize: 16 }}>Student ID: 22045903</Text>
    </View>
  );
}
