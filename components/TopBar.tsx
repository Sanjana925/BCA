import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function TopBar() {
  const router = useRouter();
  const [searchText, setSearchText] = useState('');

  const onSearchPress = () => {
    const trimmed = searchText.trim();
    if (trimmed.length > 0) {
      router.push({
        pathname: '/search',
        params: { q: trimmed },
      });
    }
  };

  return (
    <View
      style={{
        height: 60,
        backgroundColor: '#6200ee',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
      }}
    >
      <Text
        style={{ color: 'white', fontSize: 20, fontWeight: 'bold', flex: 1 }}
      >
        BCA
      </Text>

      <TextInput
        placeholder="Search..."
        placeholderTextColor="#ccc"
        style={{
          backgroundColor: '#7b52d9',
          borderRadius: 6,
          paddingHorizontal: 10,
          color: 'white',
          flex: 3,
          height: 40,
          marginRight: 10,
        }}
        value={searchText}
        onChangeText={setSearchText}
        onSubmitEditing={onSearchPress}
        returnKeyType="search"
      />

      <TouchableOpacity
        style={{ marginRight: 15 }}
        onPress={onSearchPress}
        accessibilityLabel="Search"
      >
        <MaterialIcons name="search" size={24} color="white" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/calendar')}>
        <MaterialIcons name="calendar-today" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}
