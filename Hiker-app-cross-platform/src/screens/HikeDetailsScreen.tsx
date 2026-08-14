import React, { useCallback, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { PrimaryButton } from '../components/PrimaryButton';
import { deleteHike, getHikeById } from '../database/hikeRepository';
import { Hike } from '../models/Hike';
import { cardShadow, colors, radius, spacing } from '../theme';
import { RootStackParamList } from '../types/navigation';
import { displayValue } from '../utils/format';
type Props = NativeStackScreenProps<RootStackParamList, 'HikeDetails'>;
export function HikeDetailsScreen({ navigation, route }: Props) {
  const [h, setH] = useState<Hike>();
  const [loading, setLoading] = useState(true);
  useFocusEffect(
    useCallback(() => {
      let live = true;
      getHikeById(route.params.hikeId)
        .then(x => {
          if (!live) return;
          if (x) setH(x);
          else navigation.goBack();
        })
        .catch(() => Alert.alert('Unable to load hike'))
        .finally(() => live && setLoading(false));
      return () => {
        live = false;
      };
    }, [navigation, route.params.hikeId]),
  );
  if (loading || !h)
    return (
      <View style={styles.center}>
        <Text>Loading hike…</Text>
      </View>
    );
  const rows = [
    ['Location', h.location],
    ['Date', h.date],
    ['Parking', h.parkingAvailable ? 'Available' : 'Not available'],
    ['Length', `${h.length} km`],
    ['Difficulty', h.difficulty],
    ['Weather forecast', displayValue(h.weatherForecast)],
    ['Estimated duration', displayValue(h.estimatedDuration)],
    ['Description', displayValue(h.description)],
  ];
  const remove = () =>
    Alert.alert('Delete hike?', 'This hike will be permanently deleted.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteHike(h.id);
            Alert.alert('Hike deleted', 'The hike was removed.', [
              { text: 'OK', onPress: () => navigation.popToTop() },
            ]);
          } catch {
            Alert.alert('Could not delete hike');
          }
        },
      },
    ]);
  return (
    <ScrollView contentContainerStyle={styles.root}>
      <View style={styles.card}>
        <Text style={styles.name}>{h.name}</Text>
        {rows.map(([label, value]) => (
          <View key={label} style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
          </View>
        ))}
      </View>
      <View style={styles.actions}>
        <PrimaryButton
          title="Edit"
          variant="outlined"
          onPress={() => navigation.navigate('HikeForm', { hikeId: h.id })}
          style={styles.action}
        />
        <PrimaryButton title="Delete" variant="danger" onPress={remove} style={styles.action} />
      </View>
      <PrimaryButton title="Back" variant="text" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  root: { padding: 18, paddingBottom: 36, backgroundColor: colors.background, flexGrow: 1 },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  card: { padding: 20, backgroundColor: colors.white, borderRadius: radius.card, ...cardShadow },
  name: { fontSize: 24, fontWeight: '800', color: colors.primary, marginBottom: 18 },
  row: { marginBottom: 15 },
  label: { fontWeight: '700', color: colors.text },
  value: { fontSize: 16, color: colors.muted, marginTop: 3, lineHeight: 23 },
  actions: { flexDirection: 'row', gap: spacing.md, marginTop: 18 },
  action: { flex: 1 },
});
