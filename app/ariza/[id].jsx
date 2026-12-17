import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import StatusBadge from '../../components/StatusBadge';
import { tickets } from '../../data/tickets';

export default function TicketDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const ticket = tickets.find((item) => String(item.id) === String(id));

  if (!ticket) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.warningTitle}>Arıza Kaydı Bulunamadı</Text>
          <Text style={styles.warningText}>
            "{id}" numaralı arıza kaydı sistemde mevcut değil. Lütfen listeye dönüp geçerli bir kayıt seçin.
          </Text>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Geri Dön</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.idText}>Kayıt #{ticket.id}</Text>
          <StatusBadge status={ticket.status} />
        </View>

        <Text style={styles.title}>{ticket.title}</Text>
        <Text style={styles.location}>Konum: {ticket.location}</Text>
        {ticket.description ? (
          <Text style={styles.description}>{ticket.description}</Text>
        ) : null}

        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Geri Dön</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  idText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  location: {
    fontSize: 15,
    fontWeight: '500',
    color: '#374151',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#4B5563',
  },
  warningTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#B45309',
  },
  warningText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#374151',
  },
  backButton: {
    marginTop: 6,
    backgroundColor: '#111827',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});