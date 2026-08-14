import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Hike } from '../models/Hike';
import { cardShadow, colors, radius, spacing } from '../theme';
import { PrimaryButton } from './PrimaryButton';
export function HikeCard({
  hike,
  onView,
  onEdit,
  onDelete,
}: {
  hike: Hike;
  onView: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{hike.name}</Text>
      <Text style={styles.meta}>
        {hike.location} - {hike.date}
      </Text>
      <Text style={styles.meta}>{hike.length} km</Text>
      <Text style={styles.difficulty}>{hike.difficulty}</Text>
      <View style={styles.actions}>
        <PrimaryButton title="View" variant="text" onPress={onView} />
        <PrimaryButton title="Edit" variant="text" onPress={onEdit} />
        <PrimaryButton title="Delete" variant="text" onPress={onDelete} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.card,
    padding: 16,
    marginHorizontal: 12,
    marginVertical: 6,
    ...cardShadow,
  },
  name: { fontSize: 20, fontWeight: '700', color: colors.primary },
  meta: { marginTop: 5, color: colors.text },
  difficulty: { fontWeight: '700', marginTop: 5, color: colors.text },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.xs },
});
