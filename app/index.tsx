// app/index.tsx
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { semesters } from '../constants/semesters';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 15 }}>
        Select a Semester
      </Text>
      {semesters.map((sem) => (
        <TouchableOpacity
          key={sem.id}
          style={{
            padding: 15,
            backgroundColor: '#e0e0e0',
            borderRadius: 8,
            marginBottom: 10,
          }}
          onPress={() => router.push({ pathname: '/semester/[id]', params: { id: sem.id } })}
        >
          <Text style={{ fontSize: 18 }}>{sem.name}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
