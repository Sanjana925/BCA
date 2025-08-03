// app/semester/[id]/syllabus/[code].tsx
import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { syllabus } from '../../../../constants/syllabus';

export default function CourseDetail() {
  const { id, code } = useLocalSearchParams<{ id: string; code: string }>();
  const semester = Number(id);

  // Find semester
  const semesterData = syllabus.find(s => s.semester === semester);
  // Find course by code
  const course = semesterData?.courses.find(c => c.code === code);

  if (!course) {
    return (
      <View style={styles.center}>
        <Text>Course not found for code: {code}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.subtitle}>Course Code: {course.code}</Text>
      <Text style={styles.subtitle}>Semester: {semester}</Text>


      {/* Add your syllabus details here */}
      <View style={styles.details}>
        <Text style={styles.detailsText}>
          {/* Placeholder: Replace with real syllabus details */}
          Detailed syllabus content for {course.title} goes here...
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 6,
  },
  credit: {
    fontSize: 16,
    marginBottom: 20,
  },
  details: {
    marginTop: 10,
  },
  detailsText: {
    fontSize: 16,
    lineHeight: 22,
  },
});
