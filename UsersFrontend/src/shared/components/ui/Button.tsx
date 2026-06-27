import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const buttonVariants = cva(
  'inline-flex cursor-pointer items-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground shadow-sm hover:opacity-90',

        accent: 'bg-accent text-accent-foreground shadow-sm hover:opacity-90',

        secondary:
          'border border-border bg-secondary text-secondary-foreground hover:bg-muted',

        ghost: 'text-foreground hover:bg-secondary',

        danger: 'bg-destructive text-destructive-foreground hover:opacity-90',
      },

      size: {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-sm',
        lg: 'px-6 py-3 text-base',
      },
    },

    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

interface BtnProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
}

export default function Button({
  children,
  variant,
  size,
  className,
  ...props
}: BtnProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
