import { useCallback, useState } from 'react';
import { ActivityIndicator, Alert, Image, Pressable, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../api'; import styles from '../styles';
export default function PetDetailScreen({ navigation, route }) {
  const [pet, setPet] = useState(null), [error, setError] = useState('');
  const load = useCallback(() => { setPet(null); setError(''); api(`/pets/${route.params.id}`).then(setPet).catch(e => setError(e.message)); }, [route.params.id]);
  useFocusEffect(load);
  function remove() { Alert.alert('Hapus hewan?', 'Data penyelamatan terkait ikut terhapus.', [{ text: 'Batal' }, { text: 'Hapus', style: 'destructive', onPress: async () => { try { await api(`/pets/${pet.idPet}`, { method: 'DELETE' }); navigation.popTo('Pet'); } catch (e) { setError(e.message); } } }]); }
  if (error) return <View style={styles.center}><Text style={styles.error}>{error}</Text><Pressable style={styles.button} onPress={load}><Text style={styles.buttonText}>Coba Lagi</Text></Pressable></View>;
  if (!pet) return <View style={styles.center}><ActivityIndicator /></View>;
  return <View style={styles.page}><Text style={styles.title}>{pet.namaPet}</Text><Text>Jenis: {pet.jenisPet}</Text><Text>Status: {pet.statusPet}</Text>
    {!!pet.fotoPet && <Image source={{ uri: pet.fotoPet }} style={styles.image} />}
    <Pressable style={styles.button} onPress={() => navigation.navigate('FormPet', { pet })}><Text style={styles.buttonText}>Ubah</Text></Pressable>
    <Pressable style={[styles.button, styles.danger]} onPress={remove}><Text style={styles.buttonText}>Hapus</Text></Pressable>
  </View>;
}
