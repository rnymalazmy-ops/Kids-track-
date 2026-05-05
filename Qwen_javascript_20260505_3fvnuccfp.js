import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import AsyncStorage from '@react-native-async-storage/async-storage';
import en from './en.json';
import ar from './ar.json';

const STORAGE_KEY = '@molahazati_lang';

export const setLanguage = async (lang) => {
  await AsyncStorage.setItem(STORAGE_KEY, lang);
  i18n.changeLanguage(lang);
};

export const getSavedLanguage = async () => {
  const saved = await AsyncStorage.getItem(STORAGE_KEY);
  return saved || (Localization.locale.startsWith('ar') ? 'ar' : 'en');
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar }
    },
    lng: 'en', // سيتم تعديله ديناميكياً عند التشغيل
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  });

export default i18n;