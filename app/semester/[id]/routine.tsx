import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Platform,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams } from 'expo-router';

export default function Routine() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [images, setImages] = useState<string[]>([]);
  const storageKey = `routine_images_${id}`;

  useEffect(() => {
    loadImages();
  }, []);

  async function loadImages() {
    try {
      const json = await AsyncStorage.getItem(storageKey);
      if (json) {
        setImages(JSON.parse(json));
      }
    } catch (e) {
      console.error('Failed to load routine images', e);
    }
  }

  async function saveImages(newImages: string[]) {
    try {
      await AsyncStorage.setItem(storageKey, JSON.stringify(newImages));
      setImages(newImages);
    } catch (e) {
      console.error('Failed to save routine images', e);
    }
  }

  async function requestPermission() {
    if (Platform.OS !== 'web') {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Permission to access gallery is required!');
        return false;
      }
    }
    return true;
  }

  async function pickImage() {
    const hasPermission = await requestPermission();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        quality: 1,
      });

      if (!result.canceled) {
        const selectedImages = result.assets.map(asset => asset.uri);
        const updatedImages = [...images, ...selectedImages];
        await saveImages(updatedImages);
      }
    } catch (e) {
      console.error('Image picking failed', e);
    }
  }

  if (!id) {
    return (
      <View style={styles.center}>
        <Text>Invalid semester ID</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={styles.title}>Routine - Semester {id}</Text>

      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Add Routine Image from Gallery</Text>
      </TouchableOpacity>

      {images.length === 0 ? (
        <Text style={{ marginTop: 20 }}>No routine images added yet.</Text>
      ) : (
        <ScrollView style={{ marginTop: 20 }}>
          {images.map((uri, index) => (
            <Image
              key={index}
              source={{ uri }}
              style={styles.image}
              resizeMode="contain"
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: 'bold' },
  button: {
    marginTop: 15,
    backgroundColor: '#6200ee',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  image: {
    width: '100%',
    height: 200,
    marginBottom: 15,
    borderRadius: 10,
    backgroundColor: '#eee',
  },
});
