import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { AuthHeader } from '../components/AuthHeader';
import { FormInput } from '../components/FormInput';
import { PrimaryButton } from '../components/PrimaryButton';
import { TermsCheckbox } from '../components/TermsCheckbox';
import { colors } from '../theme/colors';
import { isStrongEnoughPassword, isValidEmail } from '../utils/validators';

type FormErrors = {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
};

export function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!email.trim()) nextErrors.email = 'Please enter your email.';
    else if (!isValidEmail(email)) nextErrors.email = 'Please enter a valid email.';
    if (!password) nextErrors.password = 'Please enter a password.';
    else if (!isStrongEnoughPassword(password)) {
      nextErrors.password = 'Password must be at least 8 characters.';
    }
    if (!confirmPassword) nextErrors.confirmPassword = 'Please confirm your password.';
    else if (password !== confirmPassword) {
      nextErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!acceptedTerms) nextErrors.terms = 'Please accept the terms to continue.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSignUp = () => {
    if (!validate()) return;

    Alert.alert(
      'Account details ready',
      'The form is valid. Connect this button to your sign-up API or authentication service.',
    );
  };

  return (
    <View style={styles.screen}>
      <AuthHeader />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.formHeading}>
            <Text style={styles.formTitle}>Get started</Text>
            <Text style={styles.formSubtitle}>Enter your details to create your account.</Text>
          </View>

          <FormInput
            label="Full name"
            placeholder="e.g. John Doe"
            value={name}
            onChangeText={setName}
            autoComplete="name"
            textContentType="name"
            error={errors.name}
            returnKeyType="next"
          />

          <FormInput
            label="Email address"
            placeholder="name@example.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoComplete="email"
            textContentType="emailAddress"
            error={errors.email}
            returnKeyType="next"
          />

          <FormInput
            label="Password"
            placeholder="At least 8 characters"
            value={password}
            onChangeText={setPassword}
            isPassword
            autoComplete="new-password"
            textContentType="newPassword"
            error={errors.password}
            returnKeyType="next"
          />

          <FormInput
            label="Confirm password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            isPassword
            autoComplete="new-password"
            error={errors.confirmPassword}
            returnKeyType="done"
            onSubmitEditing={handleSignUp}
          />

          <TermsCheckbox checked={acceptedTerms} onChange={setAcceptedTerms} />
          {!!errors.terms && <Text style={styles.termsError}>{errors.terms}</Text>}

          <PrimaryButton title="Create account" onPress={handleSignUp} />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => Alert.alert('Sign in', 'Connect this to your sign-in screen.')}>
              <Text style={styles.signIn}> Sign in</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: {
    paddingHorizontal: 24,
    paddingTop: 25,
    paddingBottom: 28,
  },
  formHeading: { marginBottom: 22 },
  formTitle: { color: colors.text, fontSize: 20, fontWeight: '800' },
  formSubtitle: { color: colors.secondaryText, fontSize: 12, marginTop: 6 },
  termsError: { color: colors.danger, fontSize: 11, marginTop: -15, marginBottom: 12 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 23,
  },
  footerText: { color: colors.secondaryText, fontSize: 12 },
  signIn: { color: colors.primary, fontSize: 12, fontWeight: '800' },
});
