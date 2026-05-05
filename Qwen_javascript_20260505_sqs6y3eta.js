import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { getChildren } from '../utils/storage';

export default function ReportsScreen() {
  const [children, setChildren] = useState([]);

  useEffect(() => { getChildren().then(setChildren); }, []);

  const chartData = {
    labels: children.map(c => c.name.slice(0, 5)),
    datasets: [{
      data: children.map(c => c.observations.length)
    }]
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>تقرير شامل</Text>
      {children.map(child => {
        const counts = child.observations.reduce((acc, o) => { acc[o.type] = (acc[o.type] || 0) + 1; return acc; }, {});
        return (
          <View key={child.id} style={styles.card}>
            <Text style={styles.childName}>{child.name}</Text>
            {Object.entries(counts).map(([type, count]) => (
              <Text key={type} style={styles.count}>{type}: {count}</Text>
            ))}
          </View>
        );
      })}
      <View style={styles.chartWrapper}>
        <Text style={styles.chartTitle}>عدد الملاحظات لكل طفل</Text>
        {children.length > 0 && <BarChart data={chartData} width={350} height={220} chartConfig={{ backgroundColor: '#FFF', backgroundGradientFrom: '#FFF', backgroundGradientTo: '#FFF', decimalPlaces: 0, color: () => `#3498DB`, labelColor: () => `#555`, propsForDots: { r: '0' } }} style={{ borderRadius: 16 }} />}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { backgroundColor: '#FFF', padding: 16, borderRadius: 12, marginBottom: 12, elevation: 2 },
  childName: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  count: { fontSize: 15, color: '#666', marginBottom: 4 },
  chartWrapper: { marginTop: 10, alignItems: 'center', backgroundColor: '#FFF', padding: 16, borderRadius: 16 },
  chartTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 }
});