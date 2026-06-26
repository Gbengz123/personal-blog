import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

// ─── Variants ─────────────────────────────────────────────────────────────────

const trackVariants = cva(
  [
    'relative inline-flex shrink-0 items-center rounded-full border-2 border-transparent',
    'cursor-pointer select-none',
    'transition-colors duration-200 ease-in-out',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:cursor-not-allowed disabled:opacity-50',
  ],
  {
    variants: {
      size: {
        sm: 'h-5 w-9',
        md: 'h-6 w-11',
      },
      color: {
        primary: '',
        success: '',
      },
      checked: {
        true: '',
        false: 'bg-switch-background',
      },
    },
    compoundVariants: [
      { checked: true, color: 'primary', className: 'bg-primary' },
      { checked: true, color: 'success', className: 'bg-[var(--success)]' },
    ],
    defaultVariants: {
      size: 'md',
      color: 'primary',
      checked: false,
    },
  }
);

const thumbVariants = cva(
  [
    'pointer-events-none inline-block rounded-full bg-white shadow-sm',
    'transition-transform duration-200 ease-in-out',
  ],
  {
    variants: {
      size: {
        sm: 'h-3.5 w-3.5',
        md: 'h-4 w-4',
      },
      checked: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { size: 'sm', checked: true, className: 'translate-x-4' },
      { size: 'sm', checked: false, className: 'translate-x-0.5' },
      { size: 'md', checked: true, className: 'translate-x-6' },
      { size: 'md', checked: false, className: 'translate-x-1' },
    ],
    defaultVariants: {
      size: 'md',
      checked: false,
    },
  }
);

// ─── Types ────────────────────────────────────────────────────────────────────

type TrackVariantProps = VariantProps<typeof trackVariants>;

export interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  id?: string;
  name?: string;
  className?: string;
  size?: Exclude<TrackVariantProps['size'], null | undefined>;
  color?: Exclude<TrackVariantProps['color'], null | undefined>;
}

// ─── Component ────────────────────────────────────────────────────────────────

const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked,
      onCheckedChange,
      disabled = false,
      id,
      name,
      className,
      size = 'md',
      color = 'primary',
    },
    ref
  ) => {
    const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!disabled) onCheckedChange(!checked);
      }
    };

    return (
      <>
        {name && (
          <input
            type="hidden"
            name={name}
            value={checked ? 'on' : 'off'}
            aria-hidden="true"
          />
        )}

        <button
          ref={ref}
          type="button"
          role="switch"
          id={id}
          aria-checked={checked}
          disabled={disabled}
          onClick={() => !disabled && onCheckedChange(!checked)}
          onKeyDown={handleKeyDown}
          className={cn(trackVariants({ size, color, checked }), className)}
        >
          <span
            aria-hidden="true"
            className={thumbVariants({ size, checked })}
          />
        </button>
      </>
    );
  }
);

Switch.displayName = 'Switch';

export { Switch };
