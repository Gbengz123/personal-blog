import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const avatarVariants = cva(
  'rounded-full flex items-center justify-center font-semibold flex-shrink-0',
  {
    variants: {
      size: {
        sm: 'w-7 h-7 text-xs',
        md: 'w-9 h-9 text-sm',
        lg: 'w-12 h-12 text-base',
      },

      color: {
        default: 'bg-secondary text-foreground',
        accent: 'bg-accent text-accent-foreground',
      },
    },

    defaultVariants: {
      size: 'md',
      color: 'default',
    },
  }
);

interface AvatarProps extends VariantProps<typeof avatarVariants> {
  initials: string;
  className?: string;
}

function Avatar({ initials, size, color, className }: AvatarProps) {
  return (
    <div
      className={cn(
        avatarVariants({
          size,
          color,
        }),
        className
      )}
    >
      {initials}
    </div>
  );
}

export default Avatar;
