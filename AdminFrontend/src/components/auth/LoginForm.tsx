import { useState } from 'react';
import { useAuth } from '../../context/auth/AuthContext';
import { useNavigate, Navigate } from 'react-router-dom';

function LoginForm() {
  const { login, user } = useAuth();
  const [formError, setFormError] = useState<string>('');
  const navigate = useNavigate();

  if (user) {
    return <Navigate to="/" replace />;
  }

  async function handleLogin(e: React.SubmitEvent<HTMLFormElement>) {
    try {
      e.preventDefault();

      const formData = new FormData(e.currentTarget);
      const userData = Object.fromEntries(formData);

      const res = await fetch('http://localhost:3000/api/admin/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },

        body: JSON.stringify({
          email: userData.email,
          password: userData.password,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || res.status.toString());
      }

      const data = await res.json();

      login(data.token, data.user);
      navigate('/');
    } catch (error) {
      if (error instanceof Error) {
        //
        if (error.message === 'Failed to fetch') {
          error.message =
            'Unable to connect to the server. Please try again later.';
          // setFetchError()
        }

        // check for form error
        if (
          error.message.includes('email') ||
          error.message.includes('password')
        )
          setFormError(error.message);

        console.error('Login failed:', error.message);
      } else {
        console.error(`Unknown Error: ${error}`);
      }
    }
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
        {formError.includes('email') && (
          <p role="alert" className="text-xs text-red-500">
            {formError}
          </p>
        )}
        <input
          type="email"
          placeholder="admin@folio.com"
          name="email"
          autoComplete="email"
          required
          className="w-full bg-muted border border-muted-foreground rounded-lg px-4 py-2.5 text-sm text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-card-foreground uppercase tracking-wider">
          Password
        </label>
        {formError.includes('password') && (
          <p role="alert" className="text-xs text-red-500">
            {formError}
          </p>
        )}
        <input
          type="password"
          placeholder="••••••••"
          name="password"
          autoComplete="current-password"
          required
          className="w-full bg-muted border border-muted-foreground rounded-lg px-4 py-2.5 text-sm text-primary placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-accent text-accent-foreground font-semibold py-2.5 rounded-lg hover:opacity-90 transition-all cursor-pointer mt-2"
      >
        Sign in to Admin
      </button>
    </form>
  );
}

export default LoginForm;
