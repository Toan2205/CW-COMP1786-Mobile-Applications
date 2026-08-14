import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
export function EmptyState() {
  return (
    <View style={styles.root}>
      <Text style={styles.icon}>♧</Text>
      <Text style={styles.title}>No hikes yet</Text>
      <Text style={styles.body}>Tap + to plan your first adventure.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  icon: { fontSize: 52, color: colors.secondary },
  title: { fontSize: 20, fontWeight: '700', color: colors.text, marginTop: 8 },
  body: { fontSize: 15, color: colors.muted, marginTop: 6, textAlign: 'center' },
});
