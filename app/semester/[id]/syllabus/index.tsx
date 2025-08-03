import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, Link } from 'expo-router';
import { syllabus } from '../../../../constants/syllabus';

export default function SemesterSyllabus() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const semester = Number(id);
  const semesterData = syllabus.find(s => s.semester === semester);
  const courses = semesterData?.courses || [];

  if (!semester || !courses.length) {
    return (
      <View style={styles.center}>
        <Text>Invalid semester or no syllabus data found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Semester {semester} Syllabus</Text>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={true}>
        {/* Table Header */}
        <View style={[styles.row, styles.headerRow]}>
          <Text style={[styles.cell, styles.codeCell, styles.headerCell]}>Code</Text>
          <Text style={[styles.cell, styles.titleCell, styles.headerCell]}>Course Title</Text>
        </View>

        {/* Table Rows */}
        {courses.map(({ code, title }) => (
          <View key={code} style={styles.row}>
            <Text style={[styles.cell, styles.codeCell]}>{code}</Text>
            <Link href={`/semester/${semester}/syllabus/${code}`} asChild>
              <TouchableOpacity style={[styles.cell, styles.titleCell]}>
                <Text style={styles.linkText}>{title}</Text>
              </TouchableOpacity>
            </Link>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const BORDER_COLOR = '#444';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: BORDER_COLOR,
  },
  headerRow: {
    backgroundColor: '#eee',
    borderBottomWidth: 2,
  },
  cell: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  headerCell: {
    fontWeight: '700',
  },
  codeCell: {
    width: 110,
    textAlign: 'center',
  },
  titleCell: {
    flex: 1,
  },
  linkText: {
    color: '#1a73e8',
  },
});
