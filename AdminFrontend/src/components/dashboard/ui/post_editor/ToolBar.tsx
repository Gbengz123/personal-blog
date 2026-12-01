import type { Editor } from '@tiptap/react';
import {
  Image,
  Italic,
  Link2,
  List,
  Quote,
  Bold,
  Code,
  Pilcrow,
} from 'lucide-react';
import {
  getHeadingButtonClass,
  getToolbarButtonClass,
} from '../../../../utils/getToolbarButtonClass';
import { useEditorState } from '@tiptap/react';
import { toolbarStateSelector } from '../../../../utils/toolbarStateSelector';

type ToolbarItem = {
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  active?: boolean;
  disabled?: boolean;
  execute: (editor: Editor) => void;
};

function ToolBar({ editor }: { editor: Editor | null }) {
  const editorState = useEditorState({
    editor,
    selector: toolbarStateSelector,
  });

  if (!editor || !editorState) return null;

  const toolbarItems: ToolbarItem[] = [
    {
      label: 'Bold',
      icon: Bold,
      active: editorState.isBold,
      disabled: !editorState.canBold,
      execute: (editor) => editor.chain().focus().toggleBold().run(),
    },
    {
      label: 'Italic',
      icon: Italic,
      active: editorState.isItalic,
      disabled: !editorState.canItalic,
      execute: (editor) => editor.chain().focus().toggleItalic().run(),
    },
    {
      label: 'Quote',
      icon: Quote,
      active: editorState.isQuote,
      disabled: !editorState.canQuote,
      execute: (editor) => editor.chain().focus().toggleBlockquote().run(),
    },
    {
      label: 'List',
      icon: List,
      active: editorState.isList,
      disabled: !editorState.canList,
      execute: (editor) => editor.chain().focus().toggleBulletList().run(),
    },
    {
      label: 'Code',
      icon: Code,
      active: editorState.isCode,
      disabled: !editorState.canCode,
      execute: (editor) => editor.chain().focus().toggleCodeBlock().run(),
    },
    {
      label: 'Paragraph',
      icon: Pilcrow,
      active: editorState.isParagraph,
      execute: (editor) => editor.chain().focus().setParagraph().run(),
    },
    {
      label: 'Image',
      icon: Image,
      execute: () => {},
    },
    {
      label: 'Link',
      icon: Link2,
      execute: () => {},
    },
  ];

  const headingLevels = [1, 2, 3] as const;

  return (
    <div className="flex items-center gap-0.5 px-4 py-2.5 border-b border-border bg-secondary/30 flex-wrap">
      {toolbarItems.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.label}
            type="button"
            title={item.label}
            aria-label={item.label}
            aria-pressed={item.active}
            disabled={item.disabled}
            onClick={() => item.execute(editor)}
            className={getToolbarButtonClass(!!item.active, !!item.disabled)}
          >
            <Icon size={14} />
          </button>
        );
      })}

      <div className="w-px h-5 bg-border mx-1" aria-hidden="true" />

      {headingLevels.map((level) => {
        const active =
          level === 1
            ? editorState.isHeading1
            : level === 2
              ? editorState.isHeading2
              : editorState.isHeading3;

        return (
          <button
            key={level}
            type="button"
            aria-label={`Heading ${level}`}
            aria-pressed={active}
            onClick={() =>
              editor.chain().focus().toggleHeading({ level }).run()
            }
            className={getHeadingButtonClass(active)}
          >
            H{level}
          </button>
        );
      })}
    </div>
  );
}

export default ToolBar;
