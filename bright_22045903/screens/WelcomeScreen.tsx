import React from 'react';
import { View, Text, Button } from 'react-native';

export default function WelcomeScreen({ navigation }: any) {
  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>Campus Connect</Text>
      <Text style={{ textAlign: 'center', marginBottom: 30 }}>
        Welcome to Campus Connect! Your all-in-one university portal.
      </Text>
      <Button
        title="Get Started"
        onPress={() => navigation.navigate('Main')}
      />
    </View>
  );
}
