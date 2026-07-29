import { useRef, useState } from 'react';
import { Image, Pressable, ScrollView, Text, TextInput } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { api } from '../api'; import styles from '../styles';
export default function FormPetScreen({ navigation, route }) {
  const petLama = route.params?.pet;
  const [namaPet, setName] = useState(petLama?.namaPet || ''), [jenisPet, setType] = useState(petLama?.jenisPet || '');
  const [statusPet, setStatus] = useState(petLama?.statusPet || ''), [fotoPet, setPhoto] = useState(petLama?.fotoPet || '');
  const [cameraOpen, setCameraOpen] = useState(false), [saving, setSaving] = useState(false), [error, setError] = useState('');
  const [permission, requestPermission] = useCameraPermissions(); const camera = useRef(null);
  async function openCamera() { if (!permission?.granted && !(await requestPermission()).granted) return setError('Izin kamera ditolak'); setCameraOpen(true); }
  async function takePhoto() { const photo = await camera.current.takePictureAsync({ quality: 0.7 }); setPhoto(photo.uri); setCameraOpen(false); }
  async function save() { if (!namaPet.trim() || !jenisPet.trim() || !statusPet.trim()) return setError('Nama, jenis, dan status hewan wajib diisi'); setSaving(true); setError('');
    try { await api(petLama ? `/pets/${petLama.idPet}` : '/pets', { method: petLama ? 'PUT' : 'POST', body: JSON.stringify({ namaPet, jenisPet, statusPet, fotoPet }) }); navigation.goBack(); }
    catch (e) { setError(e.message); } finally { setSaving(false); }
  }
  return <ScrollView contentContainerStyle={styles.page}>
    <TextInput style={styles.input} value={namaPet} onChangeText={setName} placeholder="Nama hewan *" />
    <TextInput style={styles.input} value={jenisPet} onChangeText={setType} placeholder="Jenis hewan *" />
    <TextInput style={styles.input} value={statusPet} onChangeText={setStatus} placeholder="Status hewan *" />
    {cameraOpen ? <><CameraView ref={camera} style={styles.camera} facing="back" /><Pressable style={styles.button} onPress={takePhoto}><Text style={styles.buttonText}>Ambil Foto</Text></Pressable></> : <Pressable style={styles.button} onPress={openCamera}><Text style={styles.buttonText}>Buka Kamera</Text></Pressable>}
    {!!fotoPet && <Image source={{ uri: fotoPet }} style={styles.image} />}{!!error && <Text style={styles.error}>{error}</Text>}
    <Pressable disabled={saving} style={styles.button} onPress={save}><Text style={styles.buttonText}>{saving ? 'Menyimpan...' : 'Simpan'}</Text></Pressable>
  </ScrollView>;
}
