import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { I18nextProvider } from 'react-i18next';
import { I18nManager, View, ActivityIndicator } from 'react-native';
import i18n, { getSavedLanguage } from './src/i18n';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const initLang = async () => {
      const lang = await getSavedLanguage();
      await i18n.changeLanguage(lang);
      I18nManager.forceRTL(lang === 'ar');
      setReady(true);
    };
    initLang();
  }, []);

  if (!ready) {
    return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><ActivityIndicator size="large" /></View>;
  }

  return (
    <I18nextProvider i18n={i18n}>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </I18nextProvider>
  );
}