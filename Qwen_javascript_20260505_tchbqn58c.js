import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import ChildProfileScreen from '../screens/ChildProfileScreen';
import AddObservationScreen from '../screens/AddObservationScreen';
import AnalysisScreen from '../screens/AnalysisScreen';
import ReportsScreen from '../screens/ReportsScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeList" component={HomeScreen} />
    <Stack.Screen name="ChildProfile" component={ChildProfileScreen} />
    <Stack.Screen name="AddObservation" component={AddObservationScreen} />
    <Stack.Screen name="Analysis" component={AnalysisScreen} />
  </Stack.Navigator>
);

export default function AppNavigator() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      tabBarIcon: ({ color, size }) => {
        const icons = { Home: 'home', Reports: 'bar-chart' };
        return <Ionicons name={icons[route.name] || 'home'} size={size} color={color} />;
      },
    })}>
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Reports" component={ReportsScreen} />
    </Tab.Navigator>
  );
}