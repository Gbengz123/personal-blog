import type { SavePost } from '../../../../types/postTypes';
import type { Mode } from '../../../../pages/dashboard/page_content/EditPostPage';
import Header from './Header';
import { useState } from 'react';
import Editor from './Editor';
import PublishSettings from './PublishSettings';
import { Tag } from 'lucide-react';

export interface PostEditorProps {
  mode: Mode;
  postData: SavePost;
}

function PostEditor({ mode, postData }: PostEditorProps) {
  const [post, setPost] = useState<SavePost>(() => {
    if (mode === 'edit' && postData) return postData;

    return {
      title: '',
      published: false,
      content: {},
      contentText: '',
      tags: [],
      categoryId: 1,
      featured: false,
    } as SavePost;
  });

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <Header mode={mode} post={post} />

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Editor */}
        <Editor mode={mode} post={post} setPost={setPost} />

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Publish settings */}
          <PublishSettings post={post} setPost={setPost} />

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
