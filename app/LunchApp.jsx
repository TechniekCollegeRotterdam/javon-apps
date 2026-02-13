import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';

export default function LunchApp({ onBack }) {
  // 1. Gegevens voor de docent (voornaam, tussenvoegsel, achternaam)
  const [user, setUser] = useState({ firstName: '', infix: '', lastName: '' });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 2. Lijst met bestellingen en eigen invoer
  const [orders, setOrders] = useState([]);
  const [customProduct, setCustomProduct] = useState('');

  // 3. Veel gekozen producten
  const popularProducts = [
    { id: '1', name: 'Broodje Gezond', desc: 'Kaas/Ham/Ei' },
    { id: '2', name: 'Krentenbol', desc: 'Met roomboter' },
    { id: '3', name: 'Verse appelsap', desc: 'Groot glas' },
    { id: '4', name: 'Appel', desc: 'Elstar' },
  ];

  // 4. Tijd check
  const isBeforeDeadline = () => {
    const now = new Date();
    const deadline = new Date();
    deadline.setHours(11, 30, 0); //
    return now < deadline;
  };

  const handleOrder = (productName, desc = '') => {
    if (!isBeforeDeadline()) {
      Alert.alert("Helaas", "Het is na 11:30. Je kunt niet meer bestellen.");
      return;
    }

    const newOrder = {
      id: Date.now().toString(),
      teacher: `${user.firstName} ${user.infix} ${user.lastName}`.trim(),
      product: productName,
      description: desc
    };

    setOrders([newOrder, ...orders]); // Nieuwste bovenaan
    Alert.alert("Gelukt!", `${productName} is toegevoegd.`);
  };

  if (!isLoggedIn) {
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={onBack}><Text style={styles.backText}>← Menu</Text></TouchableOpacity>
        <Text style={styles.title}>Inloggen Docent</Text>
        <TextInput style={styles.input} placeholder="Voornaam" onChangeText={(t) => setUser({...user, firstName: t})} />
        <TextInput style={styles.input} placeholder="Tussenvoegsel (opt)" onChangeText={(t) => setUser({...user, infix: t})} />
        <TextInput style={styles.input} placeholder="Achternaam" onChangeText={(t) => setUser({...user, lastName: t})} />
        <TouchableOpacity style={styles.button} onPress={() => setIsLoggedIn(true)}>
          <Text style={styles.whiteText}>Start Bestellen</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={onBack}><Text style={styles.backText}>← Menu</Text></TouchableOpacity>
      <Text style={styles.title}>🥪 Lunch App</Text>
      <Text style={styles.welcome}>Hoi {user.firstName}, bestel voor 11:30u!</Text>

      {/* SECTIE: Populaire producten */}
      <Text style={styles.sectionHeader}>Veelgekozen:</Text>
      <View style={styles.popularGrid}>
        {popularProducts.map(item => (
          <TouchableOpacity key={item.id} style={styles.popularCard} onPress={() => handleOrder(item.name, item.desc)}>
            <Text style={styles.popularName}>{item.name}</Text>
            <Text style={styles.popularDesc}>{item.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* SECTIE: Eigen keuze */}
      <Text style={styles.sectionHeader}>Iets anders?</Text>
      <TextInput
        style={styles.input}
        placeholder="Type productnaam..."
        value={customProduct}
        onChangeText={setCustomProduct}
      />
      <TouchableOpacity style={styles.button} onPress={() => { handleOrder(customProduct); setCustomProduct(''); }}>
        <Text style={styles.whiteText}>Bestel eigen keuze</Text>
      </TouchableOpacity>

      {/* SECTIE: Gezamenlijke lijst (voor alle docenten zichtbaar) */}
      <Text style={styles.sectionHeader}>Bestellingen voor vandaag:</Text>
      {orders.length === 0 ? <Text style={styles.empty}>Nog geen bestellingen...</Text> : null}
      {orders.map(order => (
        <View key={order.id} style={styles.orderItem}>
          <Text style={{fontWeight: 'bold'}}>{order.teacher}:</Text>
          <Text>{order.product} {order.description ? `(${order.description})` : ''}</Text>
        </View>
      ))}
      <View style={{height: 50}} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 30, backgroundColor: 'white' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  welcome: { fontSize: 14, color: '#666', marginBottom: 20 },
  sectionHeader: { fontSize: 18, fontWeight: 'bold', marginTop: 25, marginBottom: 10 },
  input: { backgroundColor: '#f5f5f5', padding: 15, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#ddd' },
  button: { backgroundColor: '#28a745', padding: 15, borderRadius: 10, alignItems: 'center' },
  whiteText: { color: 'white', fontWeight: 'bold' },
  backText: { color: '#007AFF', marginBottom: 10, fontWeight: 'bold' },
  popularGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  popularCard: { backgroundColor: '#e8f5e9', padding: 15, borderRadius: 12, width: '48%', marginBottom: 10 },
  popularName: { fontWeight: 'bold', color: '#2e7d32' },
  popularDesc: { fontSize: 11, color: '#666' },
  orderItem: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  empty: { fontStyle: 'italic', color: '#999' }
});