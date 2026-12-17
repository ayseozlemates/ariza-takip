import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function NewTicketScreen() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!title.trim() || !location.trim()) return;
    setSubmitted(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Arıza Başlığı</Text>
      <TextInput
        style={styles.input}
        placeholder="Örn: Projeksiyon görüntü vermiyor"
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          setSubmitted(false);
        }}
      />

      <Text style={styles.label}>Konum</Text>
      <TextInput
        style={styles.input}
        placeholder="Örn: Derslik 204"
        value={location}
        onChangeText={(text) => {
          setLocation(text);
          setSubmitted(false);
        }}
      />

      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Kaydı Gönder</Text>
      </Pressable>

      {submitted ? (
        <Text style={styles.infoText}>
          Taslak alındı: "{title}" ({location}) — Durum: Bekliyor
        </Text>
      ) : null}

      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Geri Dön</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F9FAFB',
    gap: 10,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
    marginTop: 4,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  infoText: {
    marginTop: 6,
    fontSize: 14,
    color: '#15803D',
    fontWeight: '500',
  },
  backButton: {
    backgroundColor: '#111827',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});