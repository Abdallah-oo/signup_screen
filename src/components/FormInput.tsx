import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors } from '../theme/colors';

type Props = TextInputProps & {
  label: string;
  error?: string;
  isPassword?: boolean;
};

export function FormInput({
  label,
  error,
  isPassword = false,
  style,
  ...inputProps
}: Props) {
  const [secure, setSecure] = useState(isPassword);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <View style={[styles.inputWrapper, error ? styles.inputError : null]}>
        <TextInput
          {...inputProps}
          style={[styles.input, style]}
          placeholderTextColor={colors.placeholder}
          secureTextEntry={isPassword && secure}
          autoCapitalize={inputProps.keyboardType === 'email-address' ? 'none' : inputProps.autoCapitalize}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setSecure((current) => !current)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={secure ? 'Show password' : 'Hide password'}
          >
            <Text style={styles.toggleText}>{secure ? 'Show' : 'Hide'}</Text>
          </TouchableOpacity>
        )}
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputWrapper: {
    minHeight: 54,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 13,
    backgroundColor: colors.surface,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputError: { borderColor: colors.danger },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 14,
    paddingVertical: 14,
  },
  toggleText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 12,
    paddingLeft: 10,
  },
  error: {
    color: colors.danger,
    fontSize: 11,
    marginTop: 5,
  },
});
