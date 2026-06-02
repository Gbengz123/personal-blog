import { cn } from '../../../../utils/cn';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  page: number;
  totalPages: number;
  setPage: React.Dispatch<React.SetStateAction<number>>;
}

function Pagination({ page, totalPages, setPage }: PaginationProps) {
  return (
    <div className="flex items-center gap-1">
      <button
        disabled={page === 1}
        onClick={() => setPage((page) => page - 1)}
        className="w-8 h-8 flex items-center justify-center rounded border border-border text-muted-foreground hover:text-foreground disabled:opacity-40 cursor-pointer transition-all"
      >
        <ChevronLeft size={14} />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          onClick={() => setPage((page) => (page === n ? page : n))}
          className={cn(
            'w-8 h-8 flex items-center justify-center rounded text-xs font-medium cursor-pointer transition-all',
            page === n
              ? 'bg-primary text-primary-foreground'
              : 'border border-border text-muted-foreground hover:text-foreground'
          )}
        >
          {n}
        </button>
      ))}
      <button
        disabled={page === totalPages}
        onClick={() => setPage((prev) => prev + 1)}
        className="w-8 h-8 flex items-center justify-center rounded border border-border text-muted-foreground hover:text-foreground disabled:opacity-40 cursor-pointer transition-all"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  );
}

export default Pagination;
