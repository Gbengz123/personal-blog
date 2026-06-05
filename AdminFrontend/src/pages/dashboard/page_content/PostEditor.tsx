import { useState } from 'react';
import { ArrowLeft, CheckCircle, Globe, Tag, X } from 'lucide-react';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';
import Editor from '../../../components/dashboard/ui/post_editor/Editor';
import { useAuth } from '../../../context/auth/AuthContext';
import { useQuery } from '@tanstack/react-query';
import fetchData from '../../../utils/fetchData';
import type { Categories, Post } from '../../../types';

function PostEditor({ mode }: { mode: 'create' | 'edit' }) {
  const { token, logout } = useAuth();

  const fetchedPost: Post = {
    title: 'The Case Against Clever Code',
    published: true,
    content: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 1 },
          content: [{ type: 'text', text: 'Getting Started with React' }],
        },
        {
          type: 'paragraph',
          content: [
            {
              type: 'text',
              text: 'React helps developers build interactive user interfaces using reusable components.',
            },
          ],
        },
      ],
    },
    tags: ['Engineering', 'Best Practices', 'Code Quality'],
    category: 'Engineering',
    createdAt: '',
  };

  const [post, setPost] = useState<Post>(
    mode === 'edit'
      ? fetchedPost
      : ({
          title: '',
          published: false,
          content: {},
          tags: [],
          category: '',
          createdAt: '',
        } as Post)
  );

  const [saved, setSaved] = useState(false);

  const {
    data: categories,
    isPending,
    isFetching,
  } = useQuery({
    queryKey: ['categories', token],
    queryFn: () => fetchData<Categories>('posts/categories', logout, token),
    staleTime: 1000 * 60 * 10, // 10 min cache
  });

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <Link to="/posts">
          <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer group">
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            Back to Posts
          </button>
        </Link>
        <div className="flex items-center gap-2">
          {mode === 'edit' && (
            <span className="text-xs text-muted-foreground hidden sm:block">
              Last saved: May 18, 2025 at 3:42 PM
            </span>
          )}
          <Button variant="secondary" size="sm" onClick={() => setSaved(true)}>
            Save Draft
          </Button>
          <Link to={'/posts'}>
            <Button variant="accent" size="sm">
              <Globe size={14} />
              {mode === 'create' ? 'Publish' : 'Update Post'}
            </Button>
          </Link>
        </div>
      </div>

      {saved && (
        <div className="flex items-center gap-2 text-sm text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg px-4 py-3">
          <CheckCircle size={16} />
          Draft saved successfully.
          <button
            onClick={() => setSaved(false)}
            className="ml-auto cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Editor */}
        <Editor mode={mode} post={post} setPost={setPost} />

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Publish settings */}
          <div className="bg-card rounded-xl border border-border p-5 space-y-4">
            <h3 className="text-sm font-semibold text-foreground">
              Publish Settings
            </h3>
            <div className="space-y-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-muted-foreground">
                  Category
                </label>
                <select
                  value={post.category}
                  disabled={isPending || isFetching}
                  onChange={(e) =>
                    setPost({ ...post, category: e.target.value })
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

                      {categories.map((c) => (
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

          {/* Tags */}
          <div className="bg-card rounded-xl border border-border p-5 space-y-3">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Tag size={14} />
              Tags
            </h3>
            <input
              type="text"
              placeholder="Engineering, Best Practices..."
              value={post.tags}
              onChange={(e) =>
                setPost({
                  ...post,
                  tags: e.target.value.split(',').map((t) => t.trim()),
                })
              }
              className="w-full bg-input-background border border-border rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-accent transition-all"
            />
            <div className="flex flex-wrap gap-1.5">
              {post.tags.filter(Boolean).map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-secondary text-muted-foreground px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* SEO */}
          <div className="bg-card rounded-xl border border-border p-5 space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              SEO Preview
            </h3>
            <div className="rounded-lg bg-secondary/50 p-3 text-xs space-y-1">
              <p className="text-blue-600 dark:text-blue-400 font-medium truncate">
                {post.title || 'Post Title'}
              </p>
              <p className="text-green-700 dark:text-green-400">
                folio.blog/posts/
                {post.title.toLowerCase().replace(/\s+/g, '-').slice(0, 40) ||
                  'post-url'}
              </p>
              {/* <p className="text-muted-foreground line-clamp-2">
                {post.content.slice(0, 120) ||
                  'Post excerpt will appear here...'}
              </p> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostEditor;
