import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../../../context/auth/AuthContext';
import type { SavePost } from '../../../../types/postTypes';
import { getCategories } from '../../../../api/categories/categories.api';
import { Switch } from '../../../ui/Switch';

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
    queryFn: () => getCategories(token ?? '', logout),
    staleTime: 1000 * 60 * 10, // 10 min cache
  });

  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h3 className="mb-5 text-sm font-semibold text-foreground">
        Publish Settings
      </h3>

      <div className="space-y-5">
        {/* Category */}
        <div className="space-y-2">
          <label className="text-xs font-medium text-muted-foreground ">
            Category
          </label>

          <select
            value={post.categoryId ?? ''}
            disabled={isPending || isFetching}
            onChange={(e) =>
              setPost({
                ...post,
                categoryId: Number(e.target.value),
              })
            }
            className="w-full rounded-lg border border-border bg-input-background px-3 py-2 text-sm text-foreground outline-none transition focus:ring-2 focus:ring-ring/30"
          >
            {isPending ? (
              <option>Loading categories...</option>
            ) : (
              categories?.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))
            )}
          </select>
        </div>

        {/* Publish switch */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">Published</p>
            <p className="text-xs text-muted-foreground">
              Make this post publicly visible.
            </p>
          </div>

          <Switch
            checked={post.published}
            color="success"
            onCheckedChange={(checked) =>
              setPost({
                ...post,
                published: checked,
                featured: checked ? post.featured : false,
              })
            }
          />
        </div>

        <div className="border-t border-border" />

        {/* Featured */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-medium text-foreground">Featured</p>
            <p className="text-xs text-muted-foreground">
              Display this post at the top of the homepage.
            </p>
          </div>

          <Switch
            checked={post.featured}
            disabled={!post.published}
            color="success"
            onCheckedChange={(checked) =>
              setPost({
                ...post,
                featured: checked,
              })
            }
          />
        </div>
      </div>
    </div>
  );
}

export default PublishSettings;
