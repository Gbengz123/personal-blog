import { useState } from 'react';
import RichTextEditor from './RichtextEditor';

function Editor({
  editPost,
  mode,
}: {
  editPost?: any;
  mode: 'edit' | 'create';
}) {
  const [content, setContent] = useState('');
  const [title, setTitle] = useState(editPost?.title || '');

  return (
    <div className="lg:col-span-2 space-y-4">
      {/* Title */}
      <div className="bg-card rounded-xl border border-border p-6">
        <input
          type="text"
          placeholder="Post title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ fontFamily: 'var(--font-serif)' }}
          className="w-full text-2xl sm:text-3xl font-bold bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground/50 leading-tight"
        />
        <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground flex items-center gap-3">
          <span>
            {title.length > 0
              ? `${(title.split(' ').filter(Boolean).length * 1.5) | 0} min read (est.)`
              : 'Start typing...'}
          </span>
          {mode === 'edit' && (
            <>
              <span>·</span>
              <span>Edited May 18, 2025</span>
            </>
          )}
        </div>
      </div>

      {/* Rich Text Editor */}
      <RichTextEditor value={content} onChange={setContent} />
    </div>
  );
}

export default Editor;
