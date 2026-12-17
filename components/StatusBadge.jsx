import { StyleSheet, Text, View } from 'react-native';

const STATUS_COLORS = {
  Bekliyor: { bg: '#FFF3E0', text: '#E65100', border: '#FFB74D' },
  İşlemde: { bg: '#E3F2FD', text: '#1565C0', border: '#64B5F6' },
  Çözüldü: { bg: '#E8F5E9', text: '#2E7D32', border: '#81C784' },
};

export default function StatusBadge({ status }) {
  const palette = STATUS_COLORS[status] || {
    bg: '#F3F4F6',
    text: '#374151',
    border: '#D1D5DB',
  };

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: palette.bg, borderColor: palette.border },
      ]}
    >
      <Text style={[styles.text, { color: palette.text }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  text: {
    fontSize: 12,
    fontWeight: '700',
  },
});