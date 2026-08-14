import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FormField } from '../components/FormField';
import { PrimaryButton } from '../components/PrimaryButton';
import { getHikeById } from '../database/hikeRepository';
import {
  Difficulty,
  HikeFormValues,
  difficulties,
  emptyHikeForm,
  toFormValues,
} from '../models/Hike';
import { colors, radius, spacing } from '../theme';
import { RootStackParamList } from '../types/navigation';
import { formatDate, parseDate } from '../utils/format';
import { HikeFormErrors, validateHike } from '../utils/validation';
type Props = NativeStackScreenProps<RootStackParamList, 'HikeForm'>;
export function HikeFormScreen({ navigation, route }: Props) {
  const id = route.params?.hikeId;
  const [v, setV] = useState<HikeFormValues>(emptyHikeForm);
  const [e, setE] = useState<HikeFormErrors>({});
  const [dateOpen, setDateOpen] = useState(false);
  const [loading, setLoading] = useState(Boolean(id));
  useEffect(() => {
    if (!id) return;
    getHikeById(id)
      .then(h => {
        if (h) setV(toFormValues(h));
        else navigation.goBack();
      })
      .finally(() => setLoading(false));
  }, [id, navigation]);
  const set = <K extends keyof HikeFormValues>(key: K, value: HikeFormValues[K]) => {
    setV(x => ({ ...x, [key]: value }));
    setE(x => ({ ...x, [key]: undefined }));
  };
  const review = () => {
    const errors = validateHike(v);
    setE(errors);
    if (!Object.keys(errors).length) navigation.navigate('ConfirmHike', { values: v, hikeId: id });
  };
  const dateChanged = (_: DateTimePickerEvent, d?: Date) => {
    if (Platform.OS === 'android') setDateOpen(false);
    if (d) set('date', formatDate(d));
  };
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.root}>
        {loading ? (
          <Text>Loading hike…</Text>
        ) : (
          <>
            <FormField
              label="Hike name *"
              value={v.name}
              onChangeText={x => set('name', x)}
              error={e.name}
            />
            <FormField
              label="Location *"
              value={v.location}
              onChangeText={x => set('location', x)}
              error={e.location}
            />
            <Text style={styles.label}>Date *</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Choose hike date"
              style={[styles.selector, e.date && styles.invalid]}
              onPress={() => setDateOpen(true)}
            >
              <Text style={v.date ? styles.value : styles.placeholder}>
                {v.date || 'Choose a date'}
              </Text>
            </Pressable>
            {e.date ? <Text style={styles.error}>{e.date}</Text> : null}
            {dateOpen ? (
              <DateTimePicker
                value={parseDate(v.date)}
                mode="date"
                display="default"
                onChange={dateChanged}
              />
            ) : null}
            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Parking available</Text>
              <Switch
                value={v.parkingAvailable}
                onValueChange={x => set('parkingAvailable', x)}
                trackColor={{ true: colors.secondary }}
              />
            </View>
            <FormField
              label="Length (km) *"
              value={v.length}
              onChangeText={x => set('length', x)}
              keyboardType="decimal-pad"
              error={e.length}
            />
            <Text style={styles.label}>Difficulty *</Text>
            <View style={[styles.picker, e.difficulty && styles.invalid]}>
              <Picker
                selectedValue={v.difficulty}
                onValueChange={x => set('difficulty', x as Difficulty | '')}
              >
                <Picker.Item label="Choose a difficulty" value="" />
                {difficulties.map(x => (
                  <Picker.Item key={x} label={x} value={x} />
                ))}
              </Picker>
            </View>
            {e.difficulty ? <Text style={styles.error}>{e.difficulty}</Text> : null}
            <FormField
              label="Description"
              value={v.description}
              onChangeText={x => set('description', x)}
              multiline
            />
            <FormField
              label="Weather forecast"
              value={v.weatherForecast}
              onChangeText={x => set('weatherForecast', x)}
            />
            <FormField
              label="Estimated duration (e.g. 4 hours)"
              value={v.estimatedDuration}
              onChangeText={x => set('estimatedDuration', x)}
            />
            <PrimaryButton title="Review hike" onPress={review} style={styles.review} />
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.background },
  root: { padding: 18, paddingBottom: 36 },
  label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 6 },
  selector: {
    height: 50,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.input,
    backgroundColor: colors.white,
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  value: { fontSize: 16, color: colors.text },
  placeholder: { fontSize: 16, color: colors.muted },
  invalid: { borderColor: colors.danger },
  error: { color: colors.danger, fontSize: 13, marginTop: 4, marginBottom: 8 },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
  },
  switchLabel: { fontSize: 16, color: colors.text },
  picker: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.input,
    backgroundColor: colors.white,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  review: { marginTop: 8 },
});
