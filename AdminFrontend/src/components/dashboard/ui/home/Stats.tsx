import { FileText, Globe, Edit2, MessageSquare } from 'lucide-react';
import { cn } from '../../../../utils/cn';
import type { DashboardData } from '../../../../types/postTypes';

interface StatsProps {
  data: DashboardData;
}

function Stats({ data }: StatsProps) {
  const stats = [
    {
      label: 'Total Posts',
      value: data.stats.totalPosts.toString(),
      change: `+${data.stats.postsThisMonth} this month`,
      icon: <FileText size={20} />,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-900/30',
    },
    {
      label: 'Published',
      value: data.stats.publishedPosts.toString(),
      change: `${
        data.stats.totalPosts
          ? Math.round(
              (data.stats.publishedPosts / data.stats.totalPosts) * 100
            )
          : 0
      }% of total`,
      icon: <Globe size={20} />,
      color: 'text-green-500 bg-green-50 dark:bg-green-900/30',
    },
    {
      label: 'Drafts',
      value: data.stats.draftPosts.toString(),
      change: `${data.stats.draftPosts} in progress`,
      icon: <Edit2 size={20} />,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-900/30',
    },
    {
      label: 'Total Comments',
      value: data.stats.totalComments.toString(),
      change: `${data.stats.pendingReviewComments} pending review`,
      icon: <MessageSquare size={20} />,
      color: 'text-purple-500 bg-purple-50 dark:bg-purple-900/30',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-card rounded-xl border border-border p-5 hover:shadow-sm transition-all"
        >
          <div className="flex items-start justify-between mb-3">
            <div
              className={cn(
                'w-10 h-10 rounded-lg flex items-center justify-center',
                s.color
              )}
            >
              {s.icon}
            </div>
          </div>
          <div className="text-2xl font-bold text-foreground mb-0.5">
            {s.value}
          </div>
          <div className="text-sm font-medium text-foreground">{s.label}</div>
          <div className="text-xs text-muted-foreground mt-1">{s.change}</div>
        </div>
      ))}
    </div>
  );
}

export default Stats;
