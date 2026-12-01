import { cva } from 'class-variance-authority';
import {
  AlertCircle,
  AlertTriangle,
  Info,
  X,
  CircleCheckBig,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../../utils/cn';
import { toast } from 'sonner';
import type { VariantProps } from 'class-variance-authority';

const bannerVariants = cva(
  [
    'flex items-center gap-3',
    'rounded-lg border',
    'px-4 py-3.5',
    'w-full sm:w-[450px]',
  ],
  {
    variants: {
      variant: {
        default: 'bg-muted text-foreground',
        success: 'bg-success-background text-success',
        warning: 'bg-warning-background text-warning',
        destructive: 'bg-destructive-background text-destructive',
        info: 'bg-info-background text-info',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

const iconVariants = cva('shrink-0', {
  variants: {
    variant: {
      default: 'text-foreground',
      success: 'text-success',
      warning: 'text-warning',
      destructive: 'text-destructive',
      info: 'text-info',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export type BannerVariant = NonNullable<
  VariantProps<typeof bannerVariants>['variant']
>;

const variantIcons: Record<BannerVariant, LucideIcon> = {
  default: Info,
  success: CircleCheckBig,
  warning: AlertTriangle,
  destructive: AlertCircle,
  info: Info,
};

interface AlertBannerProps {
  message: string;
  variant?: BannerVariant;
  toastId: string | number;
  close?: boolean;
}

export function AlertBanner({
  message,
  variant = 'default',
  toastId,
  close,
}: AlertBannerProps) {
  const Icon = variantIcons[variant];

  return (
    <div role="status" className={cn(bannerVariants({ variant }))}>
      <Icon
        size={16}
        strokeWidth={2.25}
        className={cn(iconVariants({ variant }))}
      />
      <p className="flex-1 text-sm leading-snug font-medium">{message}</p>
      {close && (
        <button
          onClick={() => toast.dismiss(toastId)}
          aria-label="Dismiss"
          className="shrink-0 cursor-pointer opacity-60 transition-opacity hover:opacity-100"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
