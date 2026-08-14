import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '../components/PrimaryButton';
import { insertHike, updateHike } from '../database/hikeRepository';
import { cardShadow, colors, radius, spacing } from '../theme';
import { RootStackParamList } from '../types/navigation';
import { displayValue } from '../utils/format';
import { formToInput } from '../utils/validation';
type Props = NativeStackScreenProps<RootStackParamList, 'ConfirmHike'>;
export function ConfirmHikeScreen({ navigation, route }: Props) {
  const { values, hikeId } = route.params;
  const [busy, setBusy] = useState(false);
  const rows = [
    ['Name', values.name],
    ['Location', values.location],
    ['Date', values.date],
    ['Parking', values.parkingAvailable ? 'Yes' : 'No'],
    ['Length', `${values.length} km`],
    ['Difficulty', values.difficulty],
    ['Description', displayValue(values.description)],
    ['Weather forecast', displayValue(values.weatherForecast)],
    ['Estimated duration', displayValue(values.estimatedDuration)],
  ];
  const save = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const input = formToInput(values);
      const id = hikeId ? (await updateHike(hikeId, input), hikeId) : await insertHike(input);
      Alert.alert(
        hikeId ? 'Hike updated' : 'Hike saved',
        hikeId ? 'Your changes were saved successfully.' : 'Your hike was saved successfully.',
        [
          {
            text: 'OK',
            onPress: () =>
              navigation.reset({
                index: 1,
                routes: [{ name: 'Tabs' }, { name: 'HikeDetails', params: { hikeId: id } }],
              }),
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        'Could not save hike',
        error instanceof Error ? error.message : 'Please try again.',
      );
      setBusy(false);
    }
  };
  return (
    <ScrollView contentContainerStyle={styles.root}>
      <Text style={styles.intro}>Check every detail before saving.</Text>
      <View style={styles.card}>
        {rows.map(([label, value]) => (
          <View key={label} style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
          </View>
        ))}
      </View>
      <PrimaryButton
        title={hikeId ? 'Confirm update' : 'Confirm and save'}
        loading={busy}
        onPress={save}
        style={styles.button}
      />
      <PrimaryButton
        title="Go back and edit"
        variant="outlined"
        disabled={busy}
        onPress={() => navigation.goBack()}
        style={styles.button}
      />
      <PrimaryButton
        title="Cancel operation"
        variant="text"
        disabled={busy}
        onPress={() => navigation.popToTop()}
        style={styles.button}
      />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  root: { padding: 18, paddingBottom: 36, backgroundColor: colors.background, flexGrow: 1 },
  intro: { fontSize: 16, color: colors.muted, marginBottom: 14 },
  card: { backgroundColor: colors.white, borderRadius: radius.card, padding: 20, ...cardShadow },
  row: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '700', color: colors.primary, textTransform: 'uppercase' },
  value: { fontSize: 17, color: colors.text, marginTop: 3 },
  button: { marginTop: spacing.md },
});
