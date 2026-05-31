import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../utils/cn';

const dotVariants = cva('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', {
  variants: {
    type: {
      comment: 'bg-purple-400',
      publish: 'bg-green-400',
      draft: 'bg-amber-400',
      moderate: 'bg-red-400',
      default: 'bg-blue-400',
    },
  },
  defaultVariants: {
    type: 'default',
  },
});

export default function ActivityDot({
  type,
}: {
  type: VariantProps<typeof dotVariants>['type'];
}) {
  return <div className={cn(dotVariants({ type: type }))} />;
}
