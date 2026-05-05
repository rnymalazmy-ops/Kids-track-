import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { addObservation, getChildren } from '../utils/storage';

export default function ChildProfileScreen({ route, navigation }) {
  const { child, isNew } = route.params || {};
  const [currentChild, setCurrentChild] = useState(child);
  const [note, setNote] = useState('');
  const [type, setType] = useState('behavioral');
  const [selectedMedia, setSelectedMedia] = useState(null);

  useEffect(() => {
    if (isNew) {
      // هنا يمكنك إضافة مودال لاسم الطفل قبل الانتقال
      // للتبسيط، نفترض أن الطفل أُضيف مسبقاً
    }
  }, []);

  const handleSave = async () => {
    if (!currentChild || !note.trim()) return Alert.alert('تنبيه', 'أدخل الملاحظة أولاً');
    const obs = { id: Date.now().toString(), type, note, date: new Date().toISOString(), media: selectedMedia };
    await addObservation(currentChild.id, obs);
    setCurrentChild(prev => ({ ...prev, observations: [...prev.observations, obs] }));
    setNote(''); setSelectedMedia(null);
    Alert.alert('تم', 'تم حفظ الملاحظة بنجاح');
  };

  const checkNotification = () => {
    if (!currentChild) return;
    const recentBeh = currentChild.observations.filter(o => {
      if (o.type !== 'behavioral') return false;
      const d = new Date(o.date);
      const now = new Date();
      return (now - d) <= 2 * 24 * 60 * 60 * 1000;
    });
    if (recentBeh.length > 3) Alert.alert('تنبيه سلوكي', `يوجد أكثر من 3 ملاحظات سلوكية خلال يومين للطفل ${currentChild.name}`);
  };

  useEffect(() => { checkNotification(); }, [currentChild]);

  if (!currentChild) return null;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.name}>{currentChild.name}</Text>
        <Text style={styles.statusText}>حالة السلوك: {currentChild.observations.filter(o=>o.type==='behavioral').length} ملاحظات</Text>
        
        <Text style={styles.sectionTitle}>الخط الزمني</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.timeline}>
          {currentChild.observations.map(o => (
            <View key={o.id} style={styles.timelineItem}>
              <Text style={styles.timelineDate}>{new Date(o.date).toLocaleDateString()}</Text>
              <View style={[styles.dot, { backgroundColor: o.type === 'behavioral' ? '#E74C3C' : '#3498DB' }]} />
            </View>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>الملاحظات</Text>
        {currentChild.observations.map(o => (
          <View key={o.id} style={styles.obsCard}>
            <Text style={styles.obsType}>{o.type.toUpperCase()}</Text>
            <Text style={styles.obsNote}>{o.note}</Text>
            <Text style={styles.obsDate}>{new Date(o.date).toLocaleString()}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.inputArea}>
        <View style={styles.typeRow}>
          {['behavioral', 'educational', 'social'].map(t => (
            <TouchableOpacity key={t} onPress={() => setType(t)} style={[styles.typeBtn, type === t && styles.typeActive]}>
              <Text style={styles.typeText}>{t === 'behavioral' ? 'سلوكي' : t === 'educational' ? 'تعليمي' : 'اجتماعي'}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TextInput style={styles.input} placeholder="اكتب الملاحظة..." value={note} onChangeText={setNote} multiline />
        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveText}>حفظ</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ⚠️ أضف imports الناقصة: { TextInput } من react-native
// أنماط CSS مختصرة للعرض...