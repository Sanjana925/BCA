import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

// Import section components
import Notes from './notes';
import Book from './book';
import PastQuestion from './pastquestion';
import Solution from './solution';
import Mcq from './mcq';
import Routine from './routine';

const sections = [
  { key: 'Syllabus', icon: 'document-text-outline' },
  { key: 'Notes', icon: 'create-outline' },
  { key: 'Book', icon: 'book-outline' },
  { key: 'PastQuestion', icon: 'time-outline' },
  { key: 'Solution', icon: 'checkmark-done-outline' },
  { key: 'MCQ', icon: 'help-circle-outline' },
  { key: 'Routine', icon: 'calendar-outline' },
];

export default function SemesterPage() {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  const numRows = Math.ceil(sections.length / 2);
  const cardSize = screenWidth / 2;
  const cardHeight = screenHeight / numRows;

  const capitalizedSection = selectedSection
    ? selectedSection.charAt(0).toUpperCase() + selectedSection.slice(1)
    : '';

  const renderContent = () => {
    switch (selectedSection) {
      case 'notes':
        return <Notes />;
      case 'book':
        return <Book />;
      case 'pastquestion':
        return <PastQuestion />;
      case 'solution':
        return <Solution />;
      case 'mcq':
        return <Mcq />;
      case 'routine':
        return <Routine />;
      default:
        return null;
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {!selectedSection ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {sections.map((section, index) => (
            <TouchableOpacity
              key={section.key}
              style={{
                width: cardSize,
                height: cardHeight,
                justifyContent: 'center',
                alignItems: 'center',
                borderWidth: 0.5,
                borderColor: '#ccc',
              }}
              onPress={() => {
                if (section.key === 'Syllabus' && id) {
                  router.push(`/semester/${id}/syllabus`);
                } else {
                  setSelectedSection(section.key.toLowerCase());
                }
              }}
            >
              <Ionicons name={section.icon as any} size={32} color="black" />
              <Text style={{ marginTop: 8, fontSize: 16 }}>{section.key}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          {/* Header */}
          <View
            style={{
              height: 50,
              flexDirection: 'row',
              alignItems: 'center',
              borderBottomWidth: 1,
              borderBottomColor: '#ccc',
              paddingHorizontal: 10,
              position: 'relative',
            }}
          >
            <TouchableOpacity
              onPress={() => setSelectedSection(null)}
              style={{ width: 40, justifyContent: 'center', alignItems: 'flex-start' }}
              accessibilityLabel="Back"
            >
              <Ionicons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>

            <View style={{ position: 'absolute', left: 0, right: 0, alignItems: 'center' }}>
              <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{capitalizedSection}</Text>
            </View>

            <View style={{ width: 40 }} />
          </View>

          {/* Content */}
          <View style={{ flex: 1 }}>{renderContent()}</View>
        </View>
      )}
    </View>
  );
}
