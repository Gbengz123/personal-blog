import { cn } from '../../../utils/cn';
import { Skeleton } from './Skeleton';


export default function CategoryFilterSkeleton() {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {['w-14', 'w-24', 'w-24', 'w-24'].map((width, i) => (
        <Skeleton key={i} className={cn('h-9 shrink-0 rounded-full', width)} />
      ))}
    </div>
  );
}
