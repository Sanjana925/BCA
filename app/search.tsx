import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { semesters } from '../constants/semesters';

export default function Search() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const initialQuery = (params.q as string) || '';
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const filteredSemesters = semesters.filter((sem) =>
    sem.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 20,
          borderColor: '#ccc',
          borderWidth: 1,
          borderRadius: 8,
          paddingHorizontal: 10,
        }}
      >
        <TextInput
          placeholder="Search semesters..."
          value={query}
          onChangeText={setQuery}
          style={{
            flex: 1,
            height: 40,
            color: '#000',
          }}
          autoFocus
          returnKeyType="search"
        />
        <TouchableOpacity onPress={() => {}}>
          <MaterialIcons name="search" size={24} color="#555" />
        </TouchableOpacity>
      </View>

      {filteredSemesters.length === 0 ? (
        <Text style={{ fontSize: 16, color: '#999' }}>
          No result found.
        </Text>
      ) : (
        filteredSemesters.map((sem) => (
          <TouchableOpacity
            key={sem.id}
            style={{
              padding: 15,
              backgroundColor: '#e0e0e0',
              borderRadius: 8,
              marginBottom: 10,
            }}
            onPress={() =>
              router.push({ pathname: '/semester/[id]', params: { id: sem.id } })
            }
          >
            <Text style={{ fontSize: 18 }}>{sem.name}</Text>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}
