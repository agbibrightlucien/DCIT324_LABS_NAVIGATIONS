import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from './navigation/RootStack';

export default function App() {
  const [profile, setProfile] = useState({
    name: 'Bright',
    indexNumber: '22045903',
    programme: 'BSc. Computer Science',
    level: '300',
    bio: 'Computer Science student passionate about mobile development.',
  });

  return (
    <NavigationContainer>
      <RootStack profile={profile} setProfile={setProfile} />
    </NavigationContainer>
  );
}
