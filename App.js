import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from './components/ProfileCard';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ProfileCard
          name="Lionel Messi"
          role="GOAT"
          imageSource={require('./assets/messi.png')}
        />
        <ProfileCard
          name="Shabjdeed"
          role="Computer Scientist"
          imageSource={require('./assets/shabjdeed.png')}
        />
        <ProfileCard
          name="Ali daghighi"
          role="Autistic Developer"
          imageSource={require('./assets/ali.png')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  scroll: {
    padding: 20,
  },
});
