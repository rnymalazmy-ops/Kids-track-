import { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, SafeAreaView } from 'react-native';
import { getChildren, addChild } from '../utils/storage';

const STATUS_COLORS = { green: '#4CAF50', yellow: '#FFC107', red: '#F44336' };

export default function HomeScreen({ navigation }) {
  const [children, setChildren] = useState([]);

  useEffect(() => { loadChildren(); }, []);

  const loadChildren = async () => setChildren(await getChildren());

  const getStatus = (obs) => {
    const behCount = obs.filter(o => o.type === 'behavioral').length;
    return behCount <= 1 ? 'green' : behCount === 2 ? 'yellow' : 'red';
  };

  const renderChild = ({ item }) => {
    const status = getStatus(item.observations);
    return (
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ChildProfile', { child: item })}>
        <View style={[styles.statusCircle, { backgroundColor: STATUS_COLORS[status] }]} />
        <Text style={styles.name}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Molahazati Smart</Text>
        <TouchableOpacity onPress={() => navigation.navigate('ChildProfile', { child: null, isNew: true })}>
          <Text style={styles.addButton}>+</Text>
        </TouchableOpacity>
      </View>
      <FlatList data={children} keyExtractor={i => i.id} renderItem={renderChild} contentContainerStyle={styles.list} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#2C3E50' },
  addButton: { fontSize: 28, color: '#3498DB', fontWeight: 'bold' },
  list: { padding: 16 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 16, borderRadius: 16, marginBottom: 12, elevation: 2 },
  statusCircle: { width: 16, height: 16, borderRadius: 8, marginRight: 12 },
  name: { fontSize: 18, color: '#34495E' }
});