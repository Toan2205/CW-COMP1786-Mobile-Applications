import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { initializeDatabase } from './src/database/hikeRepository';
import { colors } from './src/theme';
export default function App(): React.JSX.Element {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    initializeDatabase()
      .then(() => setReady(true))
      .catch(() => setError(true));
  }, []);
  return (
    <SafeAreaProvider>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />
      {ready ? (
        <AppNavigator />
      ) : (
        <View style={styles.loading}>
          {error ? (
            <Text style={styles.error}>
              The local database could not be opened. Please restart M-Hike.
            </Text>
          ) : (
            <>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={styles.text}>Opening your trail journal…</Text>
            </>
          )}
        </View>
      )}
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F1F8E9',
  },
  text: { marginTop: 12, color: '#212121' },
  error: { color: '#B3261E', textAlign: 'center' },
});
