import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function EditProfileScreen({ route, navigation }: any) {
  const { profile, onSave } = route.params || {};

  const [name, setName] = useState(profile?.name || 'Bright');
  const [bio, setBio] = useState(profile?.bio || 'Computer Science Student');
  const [programme, setProgramme] = useState(profile?.programme || 'BSc. Computer Science');

  const handleSave = () => {
    if (onSave) {
      onSave({ name, bio, programme });
    }
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>Edit Profile</Text>

      <Text style={{ marginBottom: 5 }}>Name:</Text>
      <TextInput
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 15 }}
        value={name}
        onChangeText={setName}
      />

      <Text style={{ marginBottom: 5 }}>Bio:</Text>
      <TextInput
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 15 }}
        value={bio}
        onChangeText={setBio}
      />

      <Text style={{ marginBottom: 5 }}>Programme:</Text>
      <TextInput
        style={{ borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 20 }}
        value={programme}
        onChangeText={setProgramme}
      />

      <Button title="Save" onPress={handleSave} />
    </View>
  );
}
