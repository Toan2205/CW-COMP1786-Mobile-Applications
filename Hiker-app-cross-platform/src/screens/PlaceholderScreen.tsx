import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export function PlaceholderScreen({ kind }: { kind: 'Map' | 'Search' }) {
  return (
    <View style={styles.root}>
      <Text style={styles.icon}>{kind === 'Map' ? '\u2316' : '\u2315'}</Text>
      <Text style={styles.title}>{kind}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
    backgroundColor: colors.background,
  },
  icon: {
    fontSize: 50,
    color: colors.primary,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginTop: 8,
  },
});
