import { useState } from 'react';
import AuthHeading from '../../Layouts/AuthLayout/AuthHeading';
import { CheckCircle, ArrowLeft, Mail } from 'lucide-react';
import Button from '../../../shared/components/ui/Button';
import { Link } from 'react-router-dom';
import InputField from '../../../shared/components/ui/InputField';

function ForgotPWPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <div className="flex flex-col gap-8">
      <AuthHeading
        title="Reset password"
        subtitle="We'll send a reset link to your email"
      />
      {sent ? (
        <div className="py-4 text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
            <CheckCircle
              size={28}
              className="text-green-600 dark:text-green-400"
            />
          </div>
          <h3 className="mb-2 font-semibold text-foreground">
            Check your inbox
          </h3>
          <p className="mb-6 text-sm text-muted-foreground">
            We've sent a password reset link to <strong>{email}</strong>
          </p>
          <Link to="/auth/login">
            <Button
              variant="secondary"
              size="md"
              className="w-full justify-center"
            >
              Back to Sign In
            </Button>
          </Link>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <InputField
            label="Email address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={setEmail}
            icon={<Mail size={16} />}
            id="forgot-email"
          />
          <Button
            variant="primary"
            size="lg"
            className="w-full justify-center"
            type="submit"
            onClick={() => email && setSent(true)}
          >
            Send reset link
          </Button>
          <Link
            to="/auth/login"
            className="flex w-full cursor-pointer items-center justify-center gap-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={14} />
            Back to Sign In
          </Link>
        </form>
      )}
    </div>
  );
}

export default ForgotPWPage;
