import { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../api'; import styles from '../styles';
export default function RescueScreen({ navigation }) {
  const [data, setData] = useState([]), [loading, setLoading] = useState(true), [error, setError] = useState('');
  const load = useCallback(() => { setLoading(true); setError(''); api('/rescues').then(setData).catch(e => setError(e.message)).finally(() => setLoading(false)); }, []); useFocusEffect(load);
  if (loading) return <View style={styles.center}><ActivityIndicator /></View>;
  return <View style={styles.page}>
    <Text style={styles.sectionTitle}>Data Penyelamatan</Text>
    <Text style={styles.sectionSubtitle}>Daftar hewan beserta titik lokasi penyelamatannya.</Text>
    <Pressable style={styles.button} onPress={() => navigation.navigate('FormRescue')}><Text style={styles.buttonText}>Tambah Penyelamatan</Text></Pressable>
    {!!error && <View style={styles.stateCard}><Text style={styles.error}>{error}</Text><Pressable style={styles.button} onPress={load}><Text style={styles.buttonText}>Coba Lagi</Text></Pressable></View>}
    {!error && <FlatList contentContainerStyle={styles.list} data={data} keyExtractor={x => String(x.idRescue)} ListEmptyComponent={<View style={styles.stateCard}><Text style={styles.empty}>Belum ada data penyelamatan.</Text></View>} renderItem={({ item }) => <View style={styles.card}><Text style={styles.name}>{item.namaPet}</Text><Text style={styles.muted}>Lokasi: {item.latLoc}, {item.lngLoc}</Text></View>} />}
  </View>;
}
