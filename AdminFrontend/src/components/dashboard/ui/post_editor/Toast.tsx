import { toast } from 'sonner';
import {
  AlertCircle,
  CheckCircle2,
  Info,
  TriangleAlert,
  X,
} from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import Spinner from '../../../ui/Spinner';

const toastVariants = cva(
  [
    'relative flex items-start gap-3',
    'w-full sm:w-85',
    'text-sm',
    'rounded-lg border-l-4',
    'px-4 py-4.5 pr-10',
  ],
  {
    variants: {
      variant: {
        destructive: 'border-l-destructive bg-destructive-background',

        success: 'border-l-success bg-success-background',

        warning: 'border-l-warning bg-warning-background',

        info: 'border-l-info bg-info-background',

        loading: 'border-l-info bg-info-background',
      },
    },
    defaultVariants: {
      variant: 'info',
    },
  }
);

const iconVariants = cva('', {
  variants: {
    variant: {
      destructive: 'text-destructive',
      success: 'text-success',
      warning: 'text-warning',
      info: 'text-info',
      loading: 'text-info',
    },
  },
});

type ToastVariant = NonNullable<VariantProps<typeof toastVariants>['variant']>;

interface ToastProps {
  message: string;
  toastId?: string | number;
  variant?: ToastVariant;
}

const icons = {
  success: CheckCircle2,
  warning: TriangleAlert,
  destructive: AlertCircle,
  info: Info,
} as const;

export default function Toast({
  message,
  toastId,
  variant = 'info',
}: ToastProps) {
  const Icon = variant === 'loading' ? null : icons[variant];

  return (
    <div role="status" className={toastVariants({ variant })}>
      {/* Left icon */}
      {variant === 'loading' ? (
        <Spinner />
      ) : (
        Icon && (
          <Icon
            size={16}
            className={`${iconVariants({ variant })} shrink-0 self-center`}
          />
        )
      )}

      <p className={iconVariants({ variant })}>{message}</p>

      {/* Hide close button for loading */}
      {variant !== 'loading' && (
        <button
          onClick={() => toast.dismiss(toastId)}
          className={`absolute right-2 top-2 cursor-pointer rounded-md p-1 transition ${iconVariants(
            { variant }
          )}`}
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}
