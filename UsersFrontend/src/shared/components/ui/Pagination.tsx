import { ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '../../utils/cn';

type PaginationProps = {
  page: number;
  setPageNum: React.Dispatch<React.SetStateAction<number>>;
  totalPages: number;
};

function Pagination({ page, setPageNum, totalPages }: PaginationProps) {
  return (
    <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 pb-16 sm:px-6">
      <button
        disabled={page === 1}
        onClick={() => setPageNum((p) => p - 1)}
        className="flex size-9 cursor-pointer items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:bg-secondary hover:text-foreground disabled:opacity-40"
      >
        <ChevronLeft size={16} />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => setPageNum(n)}
          className={cn(
            'flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-sm font-medium transition-all',
            page === n
              ? 'bg-primary text-primary-foreground'
              : 'border border-border text-muted-foreground hover:bg-secondary hover:text-foreground'
          )}
        >
          {n}
        </button>
      ))}

      <button
        disabled={page === totalPages}
        onClick={() => setPageNum((p) => p + 1)}
        className="flex size-9 cursor-pointer items-center justify-center rounded-lg border border-border text-muted-foreground transition-all hover:bg-secondary hover:text-foreground disabled:opacity-40"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

export default Pagination;
