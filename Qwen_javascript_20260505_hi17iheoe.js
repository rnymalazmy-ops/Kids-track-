import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { I18nManager } from 'react-native';
import { Updates } from 'expo-updates';
import { setLanguage } from '../i18n';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const toggleLanguage = async () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    const isRTL = newLang === 'ar';
    
    await setLanguage(newLang);
    
    // تغيير اتجاه الواجهة يتطلب إعادة تحميل التطبيق في React Native
    if (I18nManager.isRTL !== isRTL) {
      I18nManager.forceRTL(isRTL);
      Updates.reloadAsync();
    }
  };

  return (
    <TouchableOpacity style={styles.btn} onPress={toggleLanguage}>
      <Text style={styles.text}>{i18n.language === 'ar' ? t('lang_en') : t('lang_ar')}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { padding: 10, borderRadius: 8, backgroundColor: '#3498DB', margin: 10, alignItems: 'center' },
  text: { color: '#FFF', fontWeight: 'bold' }
});