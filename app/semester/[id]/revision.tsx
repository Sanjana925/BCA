import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Revision() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Revision</Text>
      <Text style={styles.text}>
        This is the Revision section. You can add your revision notes or important topics here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  text: {
    fontSize: 16,
    textAlign: 'center',
  },
});
