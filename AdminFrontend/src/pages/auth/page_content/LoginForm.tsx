import { useState } from 'react';
import { useAuth } from '../../../context/auth/AuthContext';
import { Navigate } from 'react-router-dom';
import { flattenError } from 'zod';
import handleError from '../../../lib/handleError';
import type { LoginCredentials } from '../../../types/authTypes';
import { LoginSchema } from '../../../zodSchema/auth.schema';
import { useLoginMutation } from '../../../api/auth/auth.mutation';

type FormErrors = Partial<LoginCredentials>;

function LoginForm() {
  const { login, user } = useAuth();
  const [errors, setErrors] = useState<FormErrors>({});

  const loginMutation = useLoginMutation();

  if (user) {
    return <Navigate to="/" replace />;
  }

  function handleLogin(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const values = {
      email: formData.get('email') as string,
      password: formData.get('password') as string,
    };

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

    loginMutation.mutate(result.data, {
      onSuccess: ({ token, user }) => {
        login(token, user);
      },

      onError: (error) => {
        handleError(error);

        if (error.type === 'api-authentication') {
          setErrors({
            email: error.message,
            password: error.message,
          });
        }
      },
    });
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        handleLogin(e);
      }}
    >
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-card-foreground uppercase tracking-wider">
          Email
        </label>

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">{errors.email}</p>
        )}
        <input
          type="email"
          placeholder="admin@DBlog.com"
          name="email"
          autoComplete="email"
          onChange={() => {
            setErrors((prev) => ({
              ...prev,
              email: undefined,
            }));
          }}
          required
          className="w-full bg-muted border border-muted-foreground rounded-lg px-4 py-2.5 text-sm text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-card-foreground uppercase tracking-wider">
          Password
        </label>
        {errors.password && (
          <p className="mt-1 text-sm text-red-500">{errors.password}</p>
        )}
        <input
          type="password"
          placeholder="••••••••"
          name="password"
          autoComplete="current-password"
          onChange={() => {
            setErrors((prev) => ({
              ...prev,
              email: undefined,
            }));
          }}
          required
          className="w-full bg-muted border border-muted-foreground rounded-lg px-4 py-2.5 text-sm text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-accent text-accent-foreground font-semibold py-2.5 rounded-lg hover:opacity-90 transition-all cursor-pointer mt-2"
        disabled={loginMutation.isPending}
      >
        {loginMutation.isPending ? 'Signing in to admin...' : 'Sign in'}
      </button>
    </form>
  );
}

export default LoginForm;
