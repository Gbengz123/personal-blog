import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const avatarVariants = cva(
  'flex flex-shrink-0 items-center justify-center rounded-full font-semibold',
  {
    variants: {
      size: {
        sm: 'size-7 text-xs',
        md: 'size-9 text-sm',
        lg: 'size-12 text-base',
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
