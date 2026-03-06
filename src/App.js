import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import Market from './Components/Market/Market';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0f172a' }}>
      <StatusBar barStyle="light-content" />
      <Market />
    </SafeAreaView>
  );
}