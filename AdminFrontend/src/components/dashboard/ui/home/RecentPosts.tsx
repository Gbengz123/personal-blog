import type { PostSummary } from '../../../../types/postTypes';
import formatDate from '../../../../utils/formatDate';
import StatusBadge from '../../../ui/StatusBadge';
import { Link } from 'react-router-dom';
import Button from '../../../ui/Button';
import { Edit2, Eye } from 'lucide-react';

interface RecentPostsProps {
  recent: PostSummary[];
}

function RecentPosts({ recent }: RecentPostsProps) {
  return (
    <div className="lg:col-span-2 bg-card rounded-xl border border-border">
      <div className="flex items-center justify-between px-6 py-4 border-b border-border">
        <h3 className="font-semibold text-foreground">Recent Posts</h3>
        <Link to="/posts">
          <Button variant="ghost" size="sm">
            View all
          </Button>
        </Link>
      </div>
      <div className="divide-y divide-border">
        {recent.map((p) => (
          <div
            key={p.id}
            className="px-6 py-4 flex items-center gap-4 hover:bg-secondary/30 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {p.title}
              </p>
              <div className="flex items-center gap-3 mt-1">
                <StatusBadge status={p.published ? 'published' : 'draft'} />
                <span className="text-xs text-muted-foreground">
                  {formatDate(p.createdAt)}
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Eye size={10} />
                  {p.views.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Link
                to={`/edit-post/${p.id}`}
                className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer"
              >
                <Edit2 size={14} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentPosts;
