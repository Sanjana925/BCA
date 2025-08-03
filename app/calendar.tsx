import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Picker } from '@react-native-picker/picker';

type RoutineType = 'exam' | 'lecture' | 'assignment' | 'general';

type RoutineItem = {
  id: string; // unique id per routine (for editing/deleting)
  date: string; // 'YYYY-MM-DD'
  text: string;
  type: RoutineType;
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarPage() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth()); // 0-based

  const [routines, setRoutines] = useState<RoutineItem[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // For adding/editing routines
  const [modalVisible, setModalVisible] = useState(false);
  const [routineText, setRoutineText] = useState('');
  const [routineType, setRoutineType] = useState<RoutineType>('general');
  const [editingRoutineId, setEditingRoutineId] = useState<string | null>(null);

  const todayString = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    loadRoutines();
  }, []);

  // Load from AsyncStorage
  async function loadRoutines() {
    try {
      const json = await AsyncStorage.getItem('routine_dates');
      if (json) {
        const parsed = JSON.parse(json);
        setRoutines(Array.isArray(parsed) ? parsed : []);
      }
    } catch (e) {
      console.error('Failed to load routines', e);
    }
  }

  // Save to AsyncStorage
  async function saveRoutines(newRoutines: RoutineItem[]) {
    try {
      await AsyncStorage.setItem('routine_dates', JSON.stringify(newRoutines));
      setRoutines(newRoutines);
    } catch (e) {
      console.error('Failed to save routines', e);
    }
  }

  // Navigation between months
  const prevMonth = () => {
    if (month === 0) {
      setYear(year - 1);
      setMonth(11);
    } else {
      setMonth(month - 1);
    }
  };

  const nextMonth = () => {
    if (month === 11) {
      setYear(year + 1);
      setMonth(0);
    } else {
      setMonth(month + 1);
    }
  };

  // Calendar days calculation
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const calendarDays = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  // Routines filtered by date
  const getRoutinesForDate = (date: string) =>
    routines.filter((r) => r.date === date);

  // Open modal to add new routine for date
  const openAddRoutineModal = (date: string) => {
    setSelectedDate(date);
    setRoutineText('');
    setRoutineType('general');
    setEditingRoutineId(null);
    setModalVisible(true);
  };

  // Open modal to edit existing routine
  const openEditRoutineModal = (routine: RoutineItem) => {
    setSelectedDate(routine.date);
    setRoutineText(routine.text);
    setRoutineType(routine.type);
    setEditingRoutineId(routine.id);
    setModalVisible(true);
  };

  // Save new or edited routine
  const saveRoutine = () => {
    if (!selectedDate) return;
    if (!routineText.trim()) {
      Alert.alert('Error', 'Please enter routine text.');
      return;
    }

    if (editingRoutineId) {
      // Update existing
      const updated = routines.map((r) =>
        r.id === editingRoutineId
          ? { ...r, text: routineText.trim(), type: routineType }
          : r
      );
      saveRoutines(updated);
    } else {
      // Add new
      const newRoutine: RoutineItem = {
        id: Date.now().toString(),
        date: selectedDate,
        text: routineText.trim(),
        type: routineType,
      };
      saveRoutines([...routines, newRoutine]);
    }
    setModalVisible(false);
  };

  // Delete routine
  const deleteRoutine = () => {
    if (!editingRoutineId) return;
    Alert.alert(
      'Delete Routine',
      'Are you sure you want to delete this routine?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const filtered = routines.filter((r) => r.id !== editingRoutineId);
            saveRoutines(filtered);
            setModalVisible(false);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={{ flex: 1, padding: 10 }}>
        {/* Header */}
        <View style={styles.headerRow}>
          <Button title="Prev" onPress={prevMonth} />
          <Text style={styles.monthText}>
            {new Date(year, month).toLocaleString('default', { month: 'long' })} {year}
          </Text>
          <Button title="Next" onPress={nextMonth} />
        </View>

        {/* Weekday Headers */}
        <View style={styles.weekdaysRow}>
          {WEEKDAYS.map((day) => (
            <View key={day} style={styles.weekdayCell}>
              <Text style={styles.weekdayText}>{day}</Text>
            </View>
          ))}
        </View>

        {/* Calendar grid */}
        <FlatList
          data={calendarDays}
          keyExtractor={(_, i) => i.toString()}
          numColumns={7}
          scrollEnabled={false}
          renderItem={({ item }) => {
            if (item === null) {
              return <View style={[styles.dayCell, styles.emptyDay]} />;
            }
            const dayStr = String(item).padStart(2, '0');
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${dayStr}`;
            const dayRoutines = getRoutinesForDate(dateStr);
            const isToday = dateStr === todayString;

            return (
              <TouchableOpacity
                style={[styles.dayCell, isToday && styles.todayHighlight]}
                onPress={() => openAddRoutineModal(dateStr)}
              >
                <Text style={styles.dayNumber}>{item}</Text>
                <ScrollView style={styles.routineList}>
                  {dayRoutines.map((r) => (
                    <TouchableOpacity
                      key={r.id}
                      onPress={() => openEditRoutineModal(r)}
                      style={[
                        styles.routineItem,
                        r.type === 'exam' && styles.examRoutine,
                      ]}
                    >
                      <Text
                        style={[
                          styles.routineText,
                          r.type === 'exam' && { fontWeight: 'bold' },
                        ]}
                        numberOfLines={2}
                      >
                        • {r.text}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </TouchableOpacity>
            );
          }}
        />

        {/* Modal */}
        <Modal visible={modalVisible} animationType="slide" transparent>
          <View style={styles.modalBackground}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Routine for {selectedDate}</Text>

              {/* Routine Type Picker */}
              <Text style={{ marginBottom: 5 }}>Routine Type:</Text>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={routineType}
                  onValueChange={(val) => setRoutineType(val)}
                >
                  <Picker.Item label="General" value="general" />
                  <Picker.Item label="Exam" value="exam" />
                  <Picker.Item label="Lecture" value="lecture" />
                  <Picker.Item label="Assignment" value="assignment" />
                </Picker>
              </View>

              <TextInput
                multiline
                placeholder="Enter routine details..."
                value={routineText}
                onChangeText={setRoutineText}
                style={styles.textInput}
              />

              <View style={styles.modalButtonRow}>
                <Button title="Cancel" onPress={() => setModalVisible(false)} />
                {editingRoutineId && (
                  <Button
                    title="Delete"
                    color="red"
                    onPress={deleteRoutine}
                  />
                )}
                <Button title="Save" onPress={saveRoutine} />
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  monthText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  weekdaysRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 5,
  },
  weekdayCell: {
    flex: 1,
    alignItems: 'center',
  },
  weekdayText: {
    fontWeight: 'bold',
    color: '#666',
  },
  dayCell: {
    flex: 1,
    aspectRatio: 1, // square
    borderWidth: 0.5,
    borderColor: '#ddd',
    padding: 6,
    backgroundColor: 'white',
  },
  emptyDay: {
    backgroundColor: '#f9f9f9',
    borderWidth: 0,
  },
  dayNumber: {
    fontWeight: '600',
    marginBottom: 4,
    fontSize: 14,
  },
  routineList: {
    flex: 1,
  },
  routineItem: {
    paddingVertical: 2,
  },
  examRoutine: {
    backgroundColor: '#ffe6e6',
    borderRadius: 4,
  },
  routineText: {
    fontSize: 10,
    color: '#333',
  },
  todayHighlight: {
    borderColor: '#1976d2',
    borderWidth: 2,
    borderRadius: 4,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
  },
  modalTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    marginBottom: 15,
    overflow: 'hidden',
  },
  textInput: {
    height: 100,
    borderColor: '#aaa',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
    textAlignVertical: 'top',
  },
  modalButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
});
