import { useState } from 'react';
import { flattenError, z } from 'zod';
import InputField from '../../../shared/components/ui/InputField';
import Button from '../../../shared/components/ui/Button';
import { User, Mail, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import AuthHeading from '../../Layouts/AuthLayout/AuthHeading';
import { RegisterUserSchema } from '../../../shared/schemas/auth.schema';
import { useRegisterMutation } from '../../../features/auth/api/auth.mutation';

type FormErrors = Partial<
  Record<keyof z.infer<typeof RegisterUserSchema>, string>
>;

function SignUpPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});

  const registerMutation = useRegisterMutation();

  const navigate = useNavigate();

  function handleRegister() {
    const values = {
      username,
      email,
      password,
    };

    const result = RegisterUserSchema.safeParse(values);

    if (!result.success) {
      const fieldErrors = flattenError(result.error).fieldErrors;

      setErrors({
        username: fieldErrors.username?.[0],
        email: fieldErrors.email?.[0],
        password: fieldErrors.password?.[0],
      });

      return;
    }

    setErrors({});

    registerMutation.mutate(result.data, {
      onSuccess: () => {
        navigate('/auth/login');
      },
    });
  }

  return (
    <div className="flex flex-col gap-8">
      <AuthHeading
        title="Create an account"
        subtitle="Join DBlog and start engaging with ideas"
      />

      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          handleRegister();
          console.log('hi');
        }}
      >
        <div>
          <InputField
            label="Username"
            placeholder="Json123"
            value={username}
            onChange={(value) => {
              setUsername(value);
              setErrors((prev) => ({ ...prev, username: undefined }));
            }}
            icon={<User size={16} />}
            id="reg-name"
          />

          {errors.username && (
            <p className="mt-1 text-sm text-red-500">{errors.username}</p>
          )}
        </div>

        <div>
          <InputField
            label="Email address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(value) => {
              setEmail(value);
              setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            icon={<Mail size={16} />}
            id="reg-email"
          />

          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        <div>
          <InputField
            label="Password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(value) => {
              setPassword(value);
              setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            showToggle
            icon={<EyeOff size={16} />}
            id="reg-pw"
          />

          {errors.password && (
            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
          )}
        </div>

        <p className="text-xs text-muted-foreground">
          By creating an account you agree to our{' '}
          <span className="cursor-pointer text-accent hover:underline">
            Terms of Service
          </span>{' '}
          and{' '}
          <span className="cursor-pointer text-accent hover:underline">
            Privacy Policy
          </span>
          .
        </p>

        <Button
          variant="accent"
          size="lg"
          className="w-full justify-center"
          type="submit"
          disabled={registerMutation.isPending}
        >
          {registerMutation.isPending
            ? 'Creating account...'
            : 'Create account'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link
          to="/auth/login"
          className="font-medium text-accent hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default SignUpPage;
