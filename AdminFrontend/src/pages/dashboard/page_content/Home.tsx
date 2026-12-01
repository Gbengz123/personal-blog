import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../../context/auth/AuthContext';
import type { Admin } from '../../../types/userTypes';
import Stats from '../../../components/dashboard/ui/home/Stats';
import RecentPosts from '../../../components/dashboard/ui/home/RecentPosts';
import Activity from '../../../components/dashboard/ui/home/Activity';
import QuickAction from '../../../components/dashboard/ui/home/QuickAction';
import { getDahsboard } from '../../../api/posts/posts.api';
import HomeSkeleton from '../../../components/dashboard/ui/home/HomeSkeleton';

function Home() {
  const { token, user, logout } = useAuth();
  const admin = user as Admin;

  const { data, isPending, isError } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => getDahsboard({ token, logout }),
  });

  const recent = data?.recentPosts ?? [];

  return (
    <>
      {isPending || isError ? (
        <HomeSkeleton />
      ) : (
        <div className="p-6 max-w-7xl mx-auto space-y-8">
          {/* Greeting */}
          <div>
            <h2
              style={{ fontFamily: 'var(--font-serif)' }}
              className="text-2xl font-bold text-foreground"
            >
              {`Good morning, ${admin.fullName.split(' ')[0]} 👋`}
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              Here's what's happening with your blog today.
            </p>
          </div>

          <Stats data={data} />

          <div className="grid lg:grid-cols-3 gap-6">
            <RecentPosts recent={recent} />

            <div className="space-y-4">
              <Activity />
              {/* Quick actions */}
              <QuickAction />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Home;
