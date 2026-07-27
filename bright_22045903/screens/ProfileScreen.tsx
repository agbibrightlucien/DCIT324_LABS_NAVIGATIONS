import React from 'react';
import { View, Text, Button } from 'react-native';

export default function ProfileScreen({ navigation, profile, setProfile }: any) {
  const currentProfile = profile || {
    name: 'Bright',
    indexNumber: '22045903',
    programme: 'BSc. Computer Science',
    level: '300',
    bio: 'Computer Science student passionate about mobile development.',
  };

  const handleEdit = () => {
    navigation.navigate('EditProfile', {
      profile: currentProfile,
      onSave: (updated: any) => {
        if (setProfile) {
          setProfile({
            ...currentProfile,
            ...updated,
          });
        }
      },
    });
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 20 }}>Student Profile</Text>

      <Text style={{ fontSize: 16, marginBottom: 8 }}>Name: {currentProfile.name}</Text>
      <Text style={{ fontSize: 16, marginBottom: 8 }}>Index Number: {currentProfile.indexNumber}</Text>
      <Text style={{ fontSize: 16, marginBottom: 8 }}>Programme: {currentProfile.programme}</Text>
      <Text style={{ fontSize: 16, marginBottom: 8 }}>Level: {currentProfile.level}</Text>
      <Text style={{ fontSize: 16, marginBottom: 20 }}>Bio: {currentProfile.bio}</Text>

      <Button title="Edit Profile" onPress={handleEdit} />
    </View>
  );
}
