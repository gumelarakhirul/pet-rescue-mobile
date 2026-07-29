import { View, Text, Pressable } from 'react-native';
import styles from '../styles';
export default function HomeScreen({ navigation }) {
  return <View style={styles.home}><View style={styles.hero}>
    <Text style={styles.title}>Pendataan dan Penyelamatan Hewan</Text>
    <Text style={styles.subtitle}>Kelola data hewan dan catat lokasi penyelamatan dengan mudah.</Text>
    <Pressable style={styles.button} onPress={() => navigation.navigate('Pet')}><Text style={styles.buttonText}>Kelola Hewan</Text></Pressable>
    <Pressable style={styles.button} onPress={() => navigation.navigate('Rescue')}><Text style={styles.buttonText}>Kelola Penyelamatan</Text></Pressable>
  </View></View>;
}
