import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { deleteHike, getHikes } from '../database/hikeRepository';
import { Hike } from '../models/Hike';
import { RootStackParamList } from '../types/navigation';
import { colors } from '../theme';
import { HikeCard } from '../components/HikeCard';
import { EmptyState } from '../components/EmptyState';
import { ScreenMessage } from '../components/ScreenMessage';
export function HikeListScreen() {
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [data, setData] = useState<Hike[]>([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState<string>();
  const load = useCallback(async () => {
    setLoading(true);
    try {
      setData(await getHikes());
    } catch {
      setMsg('Could not load hikes.');
    } finally {
      setLoading(false);
    }
  }, []);
  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );
  const remove = (h: Hike) =>
    Alert.alert('Delete hike?', `Delete “${h.name}”? This cannot be undone.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteHike(h.id);
            setData(v => v.filter(x => x.id !== h.id));
            setMsg('Hike deleted');
          } catch {
            setMsg('Could not delete hike.');
          }
        },
      },
    ]);
  return (
    <View style={styles.root}>
      <FlatList
        data={data}
        keyExtractor={h => String(h.id)}
        renderItem={({ item }) => (
          <HikeCard
            hike={item}
            onView={() => nav.navigate('HikeDetails', { hikeId: item.id })}
            onEdit={() => nav.navigate('HikeForm', { hikeId: item.id })}
            onDelete={() => remove(item)}
          />
        )}
        ListEmptyComponent={!loading ? <EmptyState /> : null}
        contentContainerStyle={data.length ? styles.list : styles.empty}
        refreshing={loading}
        onRefresh={load}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Add hike"
        onPress={() => nav.navigate('HikeForm')}
        style={styles.fab}
      >
        <Text style={styles.plus}>+</Text>
      </Pressable>
      <ScreenMessage message={msg} onHide={() => setMsg(undefined)} />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  list: { paddingVertical: 6, paddingBottom: 90 },
  empty: { flexGrow: 1 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
  plus: { fontSize: 30, color: colors.white },
});
