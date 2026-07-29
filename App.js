import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import PetScreen from './src/screens/PetScreen';
import FormPetScreen from './src/screens/FormPetScreen';
import RescueScreen from './src/screens/RescueScreen';
import FormRescueScreen from './src/screens/FormRescueScreen';
import PetDetailScreen from './src/screens/PetDetailScreen';

const Stack = createNativeStackNavigator();
export default function App() {
  return <NavigationContainer><Stack.Navigator screenOptions={{
    headerStyle: { backgroundColor: '#2563eb' },
    headerTintColor: '#ffffff',
    headerTitleStyle: { fontWeight: '700' },
    contentStyle: { backgroundColor: '#f1f5f9' },
  }}>
    <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Beranda' }} />
    <Stack.Screen name="Pet" component={PetScreen} options={{ title: 'Daftar Hewan' }} />
    <Stack.Screen name="FormPet" component={FormPetScreen} options={{ title: 'Formulir Hewan' }} />
    <Stack.Screen name="PetDetail" component={PetDetailScreen} options={{ title: 'Detail Hewan' }} />
    <Stack.Screen name="Rescue" component={RescueScreen} options={{ title: 'Daftar Penyelamatan' }} />
    <Stack.Screen name="FormRescue" component={FormRescueScreen} options={{ title: 'Formulir Penyelamatan' }} />
  </Stack.Navigator></NavigationContainer>;
}
