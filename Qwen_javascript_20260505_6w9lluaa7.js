import { useTranslation } from 'react-i18next';

export default function HomeScreen({ navigation }) {
  const { t } = useTranslation();
  // ... باقي الكود
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{t('appName')}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('ChildProfile', { child: null, isNew: true })}>
          <Text style={styles.addButton}>+</Text>
        </TouchableOpacity>
      </View>
      <LanguageSwitcher /> {/* أضفه هنا أو في الـ Header */}
      {/* ... */}
    </SafeAreaView>
  );
}