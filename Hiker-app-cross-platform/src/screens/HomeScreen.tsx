import React, { useCallback, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { countHikes } from '../database/hikeRepository';
import { RootStackParamList } from '../types/navigation';
import { cardShadow, colors, radius } from '../theme';
import { PrimaryButton } from '../components/PrimaryButton';
export function HomeScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [count, setCount] = useState(0);
  useFocusEffect(
    useCallback(() => {
      let live = true;
      countHikes()
        .then(v => live && setCount(v))
        .catch(() => {});
      return () => {
        live = false;
      };
    }, []),
  );
  return (
    <ScrollView contentContainerStyle={styles.root}>
      <Text style={styles.heading}>Ready for your next adventure?</Text>
      <Text style={styles.subtitle}>Plan thoughtfully. Explore confidently.</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Your trail journal</Text>
        <Text style={styles.stats}>
          {count} {count === 1 ? 'hike' : 'hikes'} planned
        </Text>
        <PrimaryButton title="Plan a hike" onPress={() => nav.navigate('HikeForm')} />
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  root: { flexGrow: 1, padding: 20, backgroundColor: colors.background },
  heading: { fontSize: 26, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 16, color: colors.muted, marginTop: 6 },
  card: {
    marginTop: 24,
    padding: 22,
    borderRadius: radius.card,
    backgroundColor: colors.white,
    ...cardShadow,
  },
  cardTitle: { fontSize: 19, fontWeight: '700', color: colors.text },
  stats: { fontSize: 18, color: colors.primary, marginVertical: 16 },
});
