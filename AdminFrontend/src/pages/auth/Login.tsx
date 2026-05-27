import { useState } from 'react';
import { useAuth } from '../../context/auth/AuthContext';
import { useNavigate } from 'react-router-dom';

function Login() {
  const { login } = useAuth();
  const [formError, setFormError] = useState<string>('');
  const navigate = useNavigate();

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
      onSubmit={(e) => {
        handleLogin(e);
      }}
      className="bg-surface rounded-2xl p-8 w-full max-w-md text-2xl"
    >
      {/* Email */}
      <label className="block text-text-secondary text-[11px] font-semibold tracking-widest uppercase">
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
        autoComplete="email"
        name="email"
        required
        className="w-full bg-surface border border-border-default rounded-[10px] text-text-secondary placeholder-text-muted text-sm px-4 py-3 mb-5 outline-none focus:border-primary-hover transition-colors mt-1"
      />

      {/* Password */}
      <label className="block text-text-secondary text-[11px] font-semibold tracking-widest uppercase">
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
        autoComplete="current-password"
        name="password"
        required
        className="w-full bg-surface border border-border-default rounded-[10px] text-text-secondary placeholder-text-muted text-sm px-4 py-3 mb-6 outline-none focus:border-primary-hover transition-colors mt-1"
      />

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-primary hover:bg-primary-hover active:scale-[0.98] cursor-pointer text-white font-semibold text-base rounded-[10px] py-3.5 transition-all duration-150 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        Sign in{/* {loading ? 'Signing in…' : 'Sign in to Admin'} */}
      </button>

      {/* Error */}
      {/* {error && (
        <p className="text-[#e05a2a] text-sm text-center mt-3">{error}</p>
      )} */}
    </form>
  );
}

export default Login;
