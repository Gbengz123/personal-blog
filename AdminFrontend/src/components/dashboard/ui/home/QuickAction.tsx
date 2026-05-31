import { MessageSquare, PlusCircle, BarChart2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../../ui/Button';

function QuickAction() {
  return (
    <div className="bg-card rounded-xl border border-border p-5 space-y-2">
      <h3 className="font-semibold text-foreground text-sm mb-3">
        Quick Actions
      </h3>
      <div className="flex flex-col gap-2">
        <Link to="/create-post">
          <Button variant="accent" size="sm" className="w-full justify-start">
            <PlusCircle size={15} />
            Write New Post
          </Button>
        </Link>
        <Link to="/comments">
          <Button
            variant="secondary"
            size="sm"
            className="w-full justify-start"
          >
            <MessageSquare size={15} />
            Review Comments (4)
          </Button>
        </Link>
        <Link to="/posts">
          <Button
            variant="secondary"
            size="sm"
            className="w-full justify-start"
          >
            <BarChart2 size={15} />
            View Analytics
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default QuickAction;
