import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../../../context/auth/AuthContext';
import type { SavePost } from '../../../../types/postTypes';
import { getCategories } from '../../../../api/categories/categories.api';

export interface PublishSettingsProps {
  post: SavePost;
  setPost: React.Dispatch<React.SetStateAction<SavePost>>;
}

function PublishSettings({ post, setPost }: PublishSettingsProps) {
  const { logout, token } = useAuth();

  const {
    data: categories,
    isPending,
    isFetching,
  } = useQuery({
    queryKey: ['categories', token],
    queryFn: () => getCategories(token, logout),
    staleTime: 1000 * 60 * 10, // 10 min cache
  });

  return (
    <div className="bg-card rounded-xl border border-border p-5 space-y-4">
      <h3 className="text-sm font-semibold text-foreground mb-2">
        Publish Settings
      </h3>
      <div className="space-y-3">
        <div className="flex flex-col gap-1.5">
          {/* Later add select options for difrent post status when you update schema */}
          <label className="text-xs font-medium text-muted-foreground">
            Category
          </label>
          <select
            value={post.categoryId || ''}
            disabled={isPending || isFetching}
            onChange={(e) =>
              setPost({ ...post, categoryId: Number(e.target.value) })
            }
            className="bg-input-background border border-border rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 cursor-pointer"
          >
            {isPending ? (
              <option value="">Loading categories...</option>
            ) : (
              <>
                <option value="" disabled>
                  Select category
                </option>

                {categories?.map((c) => (
                  <option key={c.id} value={String(c.id)}>
                    {c.name}
                  </option>
                ))}
              </>
            )}
          </select>
        </div>
      </div>
    </div>
  );
}

export default PublishSettings;
