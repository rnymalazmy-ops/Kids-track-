import { View, Text, StyleSheet } from 'react-native';

export default function AnalysisScreen({ route }) {
  const { child } = route.params;
  if (!child) return null;

  const total = child.observations.length;
  const counts = child.observations.reduce((acc, o) => {
    acc[o.type] = (acc[o.type] || 0) + 1;
    return acc;
  }, {});
  const mostFrequent = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b, 'behavioral');

  const recommendations = {
    behavioral: 'يُنصح بمراقبة السلوك اليومي وتطبيق نظام المكافآت الإيجابية.',
    educational: 'جرب أنشطة تعليمية تفاعلية قصيرة لزيادة الانتباه.',
    social: 'شجع اللعب الجماعي الموجه لتعزيز التفاعل مع الأقران.'
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>تحليل ذكي: {child.name}</Text>
      <Text style={styles.info}>إجمالي الملاحظات: {total}</Text>
      <Text style={styles.info}>النوع الأكثر تكراراً: {mostFrequent}</Text>
      <View style={styles.recBox}>
        <Text style={styles.recText}>💡 التوصية:</Text>
        <Text style={styles.recValue}>{recommendations[mostFrequent]}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#FFF' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  info: { fontSize: 16, marginBottom: 8, color: '#555' },
  recBox: { marginTop: 20, padding: 16, backgroundColor: '#E8F4FD', borderRadius: 12 },
  recText: { fontWeight: 'bold', fontSize: 16, marginBottom: 6 },
  recValue: { fontSize: 15, lineHeight: 22 }
});