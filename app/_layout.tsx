// app/_layout.tsx
import React from 'react';
import { View, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import TopBar from '../components/TopBar';
import { Slot } from 'expo-router';

export default function Layout() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ height: 60 }}>
          <TopBar />
        </View>
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
          <Slot />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
