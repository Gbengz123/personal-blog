import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import ToolBar from './ToolBar';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
}

function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Write your story here...',
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden">
      {/* Toolbar */}
      <ToolBar editor={editor} />
      {/* Editor Content */}

      <EditorContent
        editor={editor}
        className="w-full px-6 py-5 bg-transparent prose"
        style={{
          fontFamily: 'var(--font-serif)',
        }}
      />
      <div className="px-4 py-2 border-t border-border bg-secondary/30 flex items-center justify-between">
        {/* <span className="text-xs text-muted-foreground">
          {content.split(/\s+/).filter(Boolean).length} words ·{' '}
          {Math.max(
            1,
            Math.round(content.split(/\s+/).filter(Boolean).length / 200)
          )}{' '}
          min read
        </span> */}
        <span className="text-xs text-muted-foreground">
          Markdown supported
        </span>
      </div>
    </div>
  );
}

export default RichTextEditor;
