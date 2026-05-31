import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const buttonVariants = cva(
  'inline-flex items-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground hover:opacity-90 shadow-sm',

        accent: 'bg-accent text-accent-foreground hover:opacity-90 shadow-sm',

        secondary:
          'bg-secondary text-secondary-foreground hover:bg-muted border border-border',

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
