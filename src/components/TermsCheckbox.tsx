import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../theme/colors';

type Props = {
  checked: boolean;
  onChange: (value: boolean) => void;
};

export function TermsCheckbox({ checked, onChange }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onChange(!checked)}
      style={styles.container}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <View style={[styles.box, checked && styles.checkedBox]}>
        {checked && <Text style={styles.check}>✓</Text>}
      </View>
      <Text style={styles.text}>
        I agree to the <Text style={styles.link}>Terms of Service</Text> and{' '}
        <Text style={styles.link}>Privacy Policy</Text>
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', marginBottom: 22 },
  box: {
    width: 19,
    height: 19,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 5,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  checkedBox: { backgroundColor: colors.primary, borderColor: colors.primary },
  check: { color: colors.white, fontSize: 12, fontWeight: '800', lineHeight: 15 },
  text: { flex: 1, color: colors.secondaryText, fontSize: 11, lineHeight: 18 },
  link: { color: colors.primary, fontWeight: '700' },
});
