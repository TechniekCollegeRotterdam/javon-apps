import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

// Importeer je eigen bestanden
import LunchApp from './LunchApp';
import CatTracker from './CatTracker';

export default function App() {
  const [screen, setScreen] = useState('menu');

  // Switch tussen de schermen
  if (screen === 'lunch') return <LunchApp onBack={() => setScreen('menu')} />;
  if (screen === 'cat') return <CatTracker onBack={() => setScreen('menu')} />;

  return (
    <View style={styles.menu}>
      <Text style={styles.header}>Mijn Apps</Text>

      <TouchableOpacity style={styles.btn} onPress={() => setScreen('lunch')}>
        <Text style={styles.btnText}>🥪 Open Lunch App</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.btn} onPress={() => setScreen('cat')}>
        <Text style={styles.btnText}>🐱 Open Cat Tracker</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f5', padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', marginBottom: 40 },
  btn: { backgroundColor: 'white', padding: 20, borderRadius: 15, width: '100%', marginBottom: 15, elevation: 3, alignItems: 'center' },
  btnText: { fontSize: 18, fontWeight: '600' }
});