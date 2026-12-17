import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, View } from 'react-native';
import TicketCard from '../components/TicketCard';
import { tickets } from '../data/tickets';

export default function TicketsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={tickets}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TicketCard
            ticket={item}
            onPress={() => router.push(`/ariza/${item.id}`)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    padding: 16,
  },
});