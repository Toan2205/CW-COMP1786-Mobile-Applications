import React, { useState } from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import { resetDatabase } from '../database/hikeRepository';
import { colors, spacing } from '../theme';
import { PrimaryButton } from '../components/PrimaryButton';
import { ScreenMessage } from '../components/ScreenMessage';
export function SettingsScreen() {
  const [dark, setDark] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string>();
  const reset = () =>
    Alert.alert(
      'Reset database?',
      'Every hike will be permanently deleted. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            setBusy(true);
            try {
              await resetDatabase();
              setMsg('Database reset');
            } catch {
              setMsg('Could not reset database.');
            } finally {
              setBusy(false);
            }
          },
        },
      ],
    );
  return (
    <View style={styles.root}>
      <Text style={styles.section}>Appearance</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Dark mode</Text>
        <Switch
          value={dark}
          onValueChange={setDark}
          trackColor={{ true: colors.secondary }}
          accessibilityLabel="Dark mode preview"
        />
      </View>
      <Text style={styles.note}>Dark mode is a preview setting in this prototype.</Text>
      <Text style={styles.section}>Data</Text>
      <PrimaryButton title="Reset database" variant="danger" loading={busy} onPress={reset} />
      <Text style={styles.about}>
        About M-Hike{`\n`}Version 1.0{`\n`}Developed for hikers who value simple, private trail
        planning. All data stays on this device.
      </Text>
      <ScreenMessage message={msg} onHide={() => setMsg(undefined)} />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, padding: 20, backgroundColor: colors.background },
  section: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  label: { fontSize: 16, color: colors.text },
  note: { fontSize: 12, color: colors.muted, marginBottom: spacing.md },
  about: { fontSize: 16, lineHeight: 26, color: colors.text, marginTop: 28 },
});
