import React from 'react';
import { View, Text, Button } from 'react-native';

export default function EventDetailsScreen({ route, navigation }: any) {
  const { event } = route.params || {};

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 10 }}>
        {event?.title || 'Event Details'}
      </Text>
      <Text style={{ fontSize: 14, color: '#666', marginBottom: 15 }}>
        Date: {event?.date || 'N/A'}
      </Text>
      <Text style={{ fontSize: 16, marginBottom: 30 }}>
        {event?.description || 'No description provided.'}
      </Text>
      <Button title="Back to Feed" onPress={() => navigation.goBack()} />
    </View>
  );
}
