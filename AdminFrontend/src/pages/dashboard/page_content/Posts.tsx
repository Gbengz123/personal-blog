import { useState } from 'react';
import { cn } from '../../../utils/cn';
import { Search, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import PostsTable from '../../../components/dashboard/ui/posts/PostsTable';

const FILTERS = ['all', 'published', 'draft'] as const;
export type Filter = (typeof FILTERS)[number];

function Posts() {
  const [searchInput, setSearchInput] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [page, setPage] = useState(1);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 justify-between">
        <div className="flex items-center gap-2 bg-secondary rounded-lg p-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-medium transition-all capitalize cursor-pointer',
                filter === f
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Search posts…"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
              }}
              className="w-full pl-9 pr-4 py-2 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-accent transition-all"
            />
          </div>
          <Link to="/create-post">
            <Button variant="accent" size="sm">
              <PlusCircle size={15} />
              New Post
            </Button>
          </Link>
        </div>
      </div>

      {/* Table */}
      <PostsTable
        filter={filter}
        searchInput={searchInput}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}

export default Posts;
