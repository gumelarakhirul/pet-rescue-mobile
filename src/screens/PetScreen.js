import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../api'; import styles from '../styles';
export default function PetScreen({ navigation }) {
  const [data, setData] = useState([]), [loading, setLoading] = useState(true), [error, setError] = useState('');
  const load = useCallback(() => { setLoading(true); setError(''); api('/pets').then(setData).catch(e => setError(e.message)).finally(() => setLoading(false)); }, []);
  useFocusEffect(load);
  if (loading) return <View style={styles.center}><ActivityIndicator /></View>;
  return <View style={styles.page}>
    <Text style={styles.sectionTitle}>Data Hewan</Text>
    <Text style={styles.sectionSubtitle}>Pilih hewan untuk melihat detail atau mengubah data.</Text>
    <Pressable style={styles.button} onPress={() => navigation.navigate('FormPet')}><Text style={styles.buttonText}>Tambah Hewan</Text></Pressable>
    {!!error && <View style={styles.stateCard}><Text style={styles.error}>{error}</Text><Pressable style={styles.button} onPress={load}><Text style={styles.buttonText}>Coba Lagi</Text></Pressable></View>}
    {!error && <FlatList contentContainerStyle={styles.list} data={data} keyExtractor={item => String(item.idPet)} ListEmptyComponent={<View style={styles.stateCard}><Text style={styles.empty}>Belum ada data hewan.</Text></View>}
      renderItem={({ item }) => <Pressable style={styles.card} onPress={() => navigation.navigate('PetDetail', { id: item.idPet })}><Text style={styles.name}>{item.namaPet}</Text><Text style={styles.muted}>{item.jenisPet} • {item.statusPet}</Text></Pressable>} />}
  </View>;
}
