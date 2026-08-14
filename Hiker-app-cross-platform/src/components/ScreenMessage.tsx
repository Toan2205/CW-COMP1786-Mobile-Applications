import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius } from '../theme';
export function ScreenMessage({ message, onHide }: { message?: string; onHide: () => void }) {
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(onHide, 3000);
    return () => clearTimeout(id);
  }, [message, onHide]);
  return message ? (
    <View accessibilityLiveRegion="polite" style={styles.box}>
      <Text style={styles.text}>{message}</Text>
    </View>
  ) : null;
}
const styles = StyleSheet.create({
  box: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    right: 18,
    backgroundColor: '#323232',
    padding: 14,
    borderRadius: radius.button,
    zIndex: 10,
  },
  text: { color: colors.white },
});
