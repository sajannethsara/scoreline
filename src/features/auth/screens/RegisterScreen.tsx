import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Alert } from 'react-native';

import { Button, TextField } from '../../../components';
import type { AuthStackScreenProps } from '../../../navigation/types';
import { getErrorMessage } from '../../../services/errors';
import { useAppTheme } from '../../../theme';
import { useRegisterMutation } from '../authApi';
import { AuthLayout } from '../components/AuthLayout';
import { Banner } from '../components/Banner';
import { registerSchema, type RegisterForm } from '../schemas';

type FieldConfig = {
  name: keyof RegisterForm;
  label: string;
  icon: 'user' | 'at-sign' | 'mail' | 'lock';
  placeholder: string;
  secure?: boolean;
  keyboardType?: 'email-address';
};

const FIELDS: FieldConfig[] = [
  { name: 'firstName', label: 'First name', icon: 'user', placeholder: 'Jane' },
  { name: 'lastName', label: 'Last name', icon: 'user', placeholder: 'Perera' },
  { name: 'username', label: 'Username', icon: 'at-sign', placeholder: 'janep' },
  { name: 'email', label: 'Email', icon: 'mail', placeholder: 'jane@example.com', keyboardType: 'email-address' },
  { name: 'password', label: 'Password', icon: 'lock', placeholder: 'At least 8 characters', secure: true },
  { name: 'confirmPassword', label: 'Confirm password', icon: 'lock', placeholder: 'Repeat password', secure: true },
];

export const RegisterScreen = ({ navigation }: AuthStackScreenProps<'Register'>) => {
  const { spacing } = useAppTheme();
  const [registerUser, { isLoading, error }] = useRegisterMutation();

  const { control, handleSubmit, formState } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onTouched',
  });

  const onSubmit = handleSubmit(async ({ confirmPassword: _confirm, ...values }) => {
    try {
      const created = await registerUser(values).unwrap();
      Alert.alert('Account created', 'Your account was created. Please sign in.');
      navigation.navigate('Login', { registeredUsername: created.username });
    } catch {
      // surfaced via error banner
    }
  });

  return (
    <AuthLayout showBrand={false} title="Create your account" subtitle="It only takes a minute.">
      {error ? <Banner tone="error" message={getErrorMessage(error, 'Registration failed.')} /> : null}
      {FIELDS.map((f) => (
        <Controller
          key={f.name}
          control={control}
          name={f.name}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextField
              testID={`register-${f.name}`}
              label={f.label}
              icon={f.icon}
              placeholder={f.placeholder}
              secure={f.secure}
              keyboardType={f.keyboardType}
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              error={formState.errors[f.name]?.message}
            />
          )}
        />
      ))}
      <Button
        testID="register-submit"
        title="Create account"
        icon="user-plus"
        onPress={onSubmit}
        loading={isLoading}
        style={{ marginTop: spacing.sm }}
      />
    </AuthLayout>
  );
};
