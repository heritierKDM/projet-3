import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import Navigation from './Components/Navigation/Navigation';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0f172a' }}>
      <StatusBar barStyle="light-content" />
      <Navigation />
    </SafeAreaView>
  );
}