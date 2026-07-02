import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EyeOff, Globe, Mail } from 'lucide-react';
import InputField from '../../../shared/components/ui/InputField';
import Button from '../../../shared/components/ui/Button';
import AuthHeading from '../../Layouts/AuthLayout/AuthHeading';
import { appAlert } from '../../../shared/lib/toasts/appAlert';
import { useLoginMutation } from '../../../features/auth/api/auth.mutation';
import { useAuth } from '../../../shared/auth/useAuth';
import type { LoginCredentials } from '../../../shared/types/auth';
import { LoginSchema } from '../../../shared/schemas/auth.schema';
import { flattenError } from 'zod';

type FormErrors = Partial<LoginCredentials>;

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});

  const loginMutation = useLoginMutation();
  const { login } = useAuth();

  function handleLogin() {

    const values = { email, password };

    // Client-side validation
    const result = LoginSchema.safeParse(values);
  
    if (!result.success) {
      const fieldErrors = flattenError(result.error).fieldErrors;
  
      setErrors({
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });
  
      return;
    }
  
    setErrors({});

    loginMutation.mutate(
      result.data,
      {
        onSuccess: ({token, user}) => {
          login(token, user);
        },

        onError: (error) => {
          if (error.type === 'api-authentication') {
            setErrors({
              email: error.message,
              password: error.message,
            });
          }
        },
      }
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <AuthHeading
        title="Welcome back"
        subtitle="Sign in to your Folio account"
      />

      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}
      >
        <div>
          <InputField
            label="Email address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(value) => {
              setEmail(value);
              setErrors((prev) => ({
                ...prev,
                email: undefined,
              }));
            }}
            icon={<Mail size={16} />}
            id="login-email"
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        <div>
          <InputField
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(value) => {
              setPassword(value);
              setErrors((prev) => ({
                ...prev,
                password: undefined,
              }));
            }}
            showToggle
            icon={<EyeOff size={16} />}
            id="login-pw"
          />

          {errors.password && (
            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
          )}
        </div>

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-muted-foreground">
            <input type="checkbox" className="rounded" />
            Remember me
          </label>

          <Link
            to="/auth/forgot"
            className="text-sm text-accent hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button
          variant="primary"
          size="lg"
          className="w-full justify-center"
          type="submit"
          disabled={loginMutation.isPending}
        >
          {loginMutation.isPending ? 'Signing in...' : 'Sign in'}
        </Button>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>

          <div className="relative flex justify-center">
            <span className="bg-background px-3 text-xs text-muted-foreground">
              or continue with
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            appAlert.info('Google authentication is not available yet')
          }
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-secondary"
        >
          <Globe size={16} />
          Continue with Google
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Don't have an account?{' '}
        <Link
          to="/auth/sign-up"
          className="font-medium text-accent hover:underline"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
