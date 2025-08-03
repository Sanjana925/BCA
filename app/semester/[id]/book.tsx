import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Type guard to confirm DocumentPicker success result with name and uri
function isSuccessResult(
  result: DocumentPicker.DocumentPickerResult
): result is DocumentPicker.DocumentPickerSuccessResult & { name: string; uri: string } {
  return (result as any).type === 'success' && 'name' in result && 'uri' in result;
}

export default function Book() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [selectedFile, setSelectedFile] = useState<string | null>(null);

  useEffect(() => {
    loadStoredFile();
  }, []);

  const loadStoredFile = async () => {
    const stored = await AsyncStorage.getItem(`book_file_${id}`);
    if (stored) {
      setSelectedFile(stored);
    }
  };

  const pickDocument = async (type: 'pdf' | 'ppt') => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type:
          type === 'pdf'
            ? 'application/pdf'
            : [
                'application/vnd.ms-powerpoint',
                'application/vnd.openxmlformats-officedocument.presentationml.presentation',
              ],
        copyToCacheDirectory: true,
      });

      if (isSuccessResult(result)) {
        const fileName = result.name;
        const fileUri = result.uri;
        const destPath = FileSystem.documentDirectory + fileName;

        await FileSystem.copyAsync({
          from: fileUri,
          to: destPath,
        });

        setSelectedFile(fileName);
        await AsyncStorage.setItem(`book_file_${id}`, fileName);

        Alert.alert('File Saved Locally', `Saved as: ${fileName}`);
      }
    } catch (error) {
      console.error('Document pick error:', error);
      Alert.alert('Error', 'Failed to select or save file.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book</Text>
      {id && <Text style={styles.semester}>Semester ID: {id}</Text>}

      <TouchableOpacity style={styles.button} onPress={() => pickDocument('pdf')}>
        <Text style={styles.buttonText}>Add PDF</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => pickDocument('ppt')}>
        <Text style={styles.buttonText}>Add PPT</Text>
      </TouchableOpacity>

      {selectedFile && <Text style={styles.fileName}>Saved: {selectedFile}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  semester: { marginBottom: 20, fontSize: 16 },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  fileName: {
    marginTop: 20,
    fontSize: 16,
    color: '#333',
  },
});
