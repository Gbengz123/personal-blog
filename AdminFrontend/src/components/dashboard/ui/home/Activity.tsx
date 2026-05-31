import ActivityDot from '../../../ui/ActivityDot';

type ActivityType = 'comment' | 'publish' | 'draft' | 'moderate' | 'default';
const activity = [
  {
    action: 'New comment on',
    target: '"The Philosophy of Clean Code"',
    time: '2m ago',
    type: 'comment',
  },
  {
    action: 'Post published:',
    target: '"Designing for Flow"',
    time: '1h ago',
    type: 'publish',
  },
  {
    action: 'Draft saved:',
    target: '"Async Everything"',
    time: '3h ago',
    type: 'draft',
  },
  {
    action: '4 comments pending review',
    target: '',
    time: '5h ago',
    type: 'moderate',
  },
];

function Activity() {
  return (
    <div className="bg-card rounded-xl border border-border">
      <div className="px-5 py-4 border-b border-border">
        <h3 className="font-semibold text-foreground">Recent Activity</h3>
      </div>
      <div className="divide-y divide-border">
        {activity.map((a, i) => (
          <div key={i} className="px-5 py-3 flex items-start gap-3">
            <ActivityDot type={a.type as ActivityType} />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-foreground">
                {a.action} <span className="font-medium">{a.target}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Activity;
