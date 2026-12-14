import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/store/hooks';
import { AppText, Button, TextField } from '../../../components';
import type { AuthStackScreenProps } from '../../../navigation/types';
import { getErrorMessage } from '../../../services/errors';
import { useAppTheme } from '../../../theme';
import { useLoginMutation } from '../authApi';
import { completeLogin } from '../authSlice';
import { AuthLayout } from '../components/AuthLayout';
import { Banner } from '../components/Banner';
import { loginSchema, type LoginForm } from '../schemas';

export const DEMO_CREDENTIALS = { username: 'emilys', password: 'emilyspass' } as const;

export const LoginScreen = ({ navigation, route }: AuthStackScreenProps<'Login'>) => {
  const { spacing } = useAppTheme();
  const dispatch = useAppDispatch();
  const [login, { isLoading, error, reset }] = useLoginMutation();
  const registeredUsername = route.params?.registeredUsername;
  const pendingTeamId = useAppSelector((s) => s.auth.pendingTeamId);

  const { control, handleSubmit, setValue, formState } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: registeredUsername ?? '', password: '' },
    mode: 'onTouched',
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const { accessToken, refreshToken: _refresh, ...user } = await login(values).unwrap();
      await dispatch(completeLogin({ token: accessToken, user })).unwrap();
    } catch {
      // error is surfaced through the mutation state below
    }
  });

  const fillDemo = () => {
    reset();
    setValue('username', DEMO_CREDENTIALS.username, { shouldValidate: true });
    setValue('password', DEMO_CREDENTIALS.password, { shouldValidate: true });
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to follow your favourite teams.">
      {registeredUsername ? (
        <Banner
          tone="info"
          message={`Account "${registeredUsername}" created. DummyJSON doesn't store new users, so sign in with the demo account below.`}
        />
      ) : null}
      {pendingTeamId ? (
        <Banner tone="info" message="Sign in to open the team that was shared with you." />
      ) : null}
      {error ? <Banner tone="error" message={getErrorMessage(error, 'Login failed.')} /> : null}

      <Controller
        control={control}
        name="username"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextField
            testID="login-username"
            label="Username"
            icon="user"
            placeholder="e.g. emilys"
            autoComplete="username"
            textContentType="username"
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            error={formState.errors.username?.message}
            returnKeyType="next"
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextField
            testID="login-password"
            label="Password"
            icon="lock"
            placeholder="Your password"
            secure
            autoComplete="password"
            textContentType="password"
            value={value}
            onBlur={onBlur}
            onChangeText={onChange}
            error={formState.errors.password?.message}
            returnKeyType="go"
            onSubmitEditing={() => onSubmit()}
          />
        )}
      />

      <Button
        testID="login-submit"
        title="Sign in"
        icon="log-in"
        onPress={onSubmit}
        loading={isLoading}
        style={{ marginTop: spacing.sm }}
      />
      <Button
        title="Use demo account"
        variant="ghost"
        icon="zap"
        onPress={fillDemo}
        style={{ marginTop: spacing.sm }}
        accessibilityHint="Fills in the DummyJSON demo username and password"
      />

      <View style={{ alignItems: 'center', marginTop: spacing.md }}>
        <AppText muted variant="caption">
          New to Scoreline?
        </AppText>
        <Button title="Create an account" variant="ghost" onPress={() => navigation.navigate('Register')} />
      </View>
    </AuthLayout>
  );
};
