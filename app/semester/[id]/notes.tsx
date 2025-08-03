// app/semester/[id]/notes.tsx
import React from 'react';
import { View, Text } from 'react-native';
import TopBar from '../../../components/TopBar';
import { useLocalSearchParams } from 'expo-router';

export default function NotesPage() {
  const { id } = useLocalSearchParams<{ id: string }>();

  if (!id) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Invalid semester ID</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <TopBar />
      <View style={{ flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontSize: 22, fontWeight: 'bold' }}>
          Semester {id} - Notes Page (Custom content here)
        </Text>
      </View>
    </View>
  );
}
