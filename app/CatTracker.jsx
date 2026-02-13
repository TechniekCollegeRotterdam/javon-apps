import React, { useState, useMemo } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

export default function CatTracker({ onBack }) {
  const rotterdamBase = { latitude: 51.9225, longitude: 4.47917 };

  // Functie voor een pad
  const generateRealisticPath = (startLat, startLon) => {
    let path = [{ latitude: startLat, longitude: startLon }];
    let currentLat = startLat;
    let currentLon = startLon;
    for (let i = 0; i < 12; i++) {
      currentLat += (Math.random() - 0.5) * 0.002;
      currentLon += (Math.random() - 0.5) * 0.002;
      path.push({ latitude: currentLat, longitude: currentLon });
    }
    return path;
  };


  const [cats, setCats] = useState([
    {
      id: '1',
      name: 'Simba',
      speedMultiplier: 4.2, //
      route: generateRealisticPath(51.9225, 4.47917)
    }
  ]);

  const [newCatName, setNewCatName] = useState('');
  const [selectedCatId, setSelectedCatId] = useState('1');

  const currentCat = cats.find(c => c.id === selectedCatId) || cats[0];

  // Berekening van statistieken
  const stats = useMemo(() => {
    if (!currentCat) return { distance: "0.00", speed: "0.0" };

    let totalDist = 0;
    for (let i = 0; i < currentCat.route.length - 1; i++) {
      const p1 = currentCat.route[i];
      const p2 = currentCat.route[i+1];
      // Pythagoras voor afstand
      const d = Math.sqrt(Math.pow(p2.latitude - p1.latitude, 2) + Math.pow(p2.longitude - p1.longitude, 2)) * 111;
      totalDist += d;
    }


    const displaySpeed = currentCat.speedMultiplier + (Math.random() - 0.5) * 0.4;

    return {
      distance: totalDist.toFixed(2),
      speed: displaySpeed.toFixed(1)
    };
  }, [currentCat]);

  const addCat = () => {
    if (newCatName.trim()) {
      const startLat = rotterdamBase.latitude + (Math.random() - 0.5) * 0.01;
      const startLon = rotterdamBase.longitude + (Math.random() - 0.5) * 0.01;

      const newCat = {
        id: Date.now().toString(),
        name: newCatName,
        // elke nieuwe kat een basissnelheid tussen 2.5 en 6.0 km/u
        speedMultiplier: 2.5 + Math.random() * 3.5,
        route: generateRealisticPath(startLat, startLon)
      };
      setCats([...cats, newCat]);
      setSelectedCatId(newCat.id);
      setNewCatName('');
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        region={{
          latitude: currentCat.route[currentCat.route.length - 1].latitude,
          longitude: currentCat.route[currentCat.route.length - 1].longitude,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
      >
        <Marker
          coordinate={currentCat.route[currentCat.route.length - 1]}
          title={currentCat.name}
          pinColor="orange"
        />
        <Polyline coordinates={currentCat.route} strokeColor="#FF6B6B" strokeWidth={4} />
      </MapView>

      <View style={styles.infoPanel}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}><Text style={styles.backText}>← Menu</Text></TouchableOpacity>
        <Text style={styles.title}>📍 Tracker: {currentCat.name}</Text>

        <View style={styles.statsRow}>
          <View style={styles.statBox}><Text style={styles.label}>Afstand</Text><Text style={styles.value}>{stats.distance} km</Text></View>
          <View style={styles.statBox}><Text style={styles.label}>Snelheid</Text><Text style={styles.value}>{stats.speed} km/u</Text></View>
        </View>

        <Text style={styles.subHeader}>Kies kat:</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={cats}
          renderItem={({item}) => (
            <TouchableOpacity
              style={[styles.chip, selectedCatId === item.id && styles.activeChip]}
              onPress={() => setSelectedCatId(item.id)}
            >
              <Text style={selectedCatId === item.id ? {color: 'white', fontWeight: 'bold'} : {}}>{item.name}</Text>
            </TouchableOpacity>
          )}
        />

        <View style={styles.addSection}>
          <TextInput style={styles.input} placeholder="Naam..." value={newCatName} onChangeText={setNewCatName} />
          <TouchableOpacity style={styles.addButton} onPress={addCat}><Text style={{color: 'white'}}>Voeg toe</Text></TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// Styling
const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  infoPanel: { height: 380, backgroundColor: 'white', padding: 20, borderTopLeftRadius: 30, borderTopRightRadius: 30, elevation: 15 },
  backBtn: { marginBottom: 5 },
  backText: { color: '#007AFF', fontWeight: 'bold' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  statBox: { backgroundColor: '#fdf2f2', padding: 12, borderRadius: 15, width: '48%', borderLeftWidth: 4, borderLeftColor: '#FF6B6B' },
  label: { fontSize: 10, color: '#999', textTransform: 'uppercase' },
  value: { fontSize: 18, fontWeight: 'bold' },
  subHeader: { fontWeight: 'bold', marginBottom: 10 },
  chip: { paddingHorizontal: 15, paddingVertical: 8, backgroundColor: '#eee', borderRadius: 20, marginRight: 10, height: 40 },
  activeChip: { backgroundColor: '#FF6B6B' },
  addSection: { flexDirection: 'row', marginTop: 15, alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#f0f0f0', borderRadius: 10, padding: 10, marginRight: 10 },
  addButton: { backgroundColor: '#28a745', padding: 12, borderRadius: 10 }
});