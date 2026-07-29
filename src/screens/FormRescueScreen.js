import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text } from 'react-native';
import * as Location from 'expo-location';
import { api } from '../api'; import styles from '../styles';
export default function FormRescueScreen({ navigation }) {
  const [pets, setPets] = useState([]), [idPet, setId] = useState(null), [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(true), [saving, setSaving] = useState(false), [error, setError] = useState('');
  useEffect(() => { api('/pets').then(setPets).catch(e => setError(e.message)).finally(() => setLoading(false)); }, []);
  async function locate() { setError(''); const permission = await Location.requestForegroundPermissionsAsync(); if (permission.status !== 'granted') return setError('Izin lokasi ditolak');
    try { setCoords((await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High })).coords); } catch (e) { setError(e.message); }
  }
  async function save() { if (!idPet || !coords) return setError('Pilih hewan dan ambil lokasi'); setSaving(true); setError('');
    try { await api('/rescues', { method: 'POST', body: JSON.stringify({ idPet, lngLoc: String(coords.longitude), latLoc: String(coords.latitude) }) }); navigation.goBack(); }
    catch (e) { setError(e.message); } finally { setSaving(false); }
  }
  if (loading) return <ActivityIndicator style={styles.center} />;
  return <ScrollView contentContainerStyle={styles.page}><Text style={styles.name}>Pilih hewan</Text>
    {!pets.length && <Text style={styles.error}>Tambahkan hewan terlebih dahulu.</Text>}
    {pets.map(x => <Pressable key={x.idPet} onPress={() => setId(x.idPet)} style={[styles.card, idPet === x.idPet && styles.selected]}><Text>{x.namaPet}</Text></Pressable>)}
    <Pressable style={styles.button} onPress={locate}><Text style={styles.buttonText}>Ambil Lokasi</Text></Pressable>
    {coords && <Text style={styles.card}>Garis lintang: {coords.latitude}{'\n'}Garis bujur: {coords.longitude}</Text>}{!!error && <Text style={styles.error}>{error}</Text>}
    <Pressable disabled={saving || !pets.length} style={styles.button} onPress={save}><Text style={styles.buttonText}>{saving ? 'Menyimpan...' : 'Simpan Penyelamatan'}</Text></Pressable>
  </ScrollView>;
}
