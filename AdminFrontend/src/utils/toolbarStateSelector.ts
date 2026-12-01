import type { Editor } from '@tiptap/core';
import type { EditorStateSnapshot } from '@tiptap/react';

export function toolbarStateSelector(ctx: EditorStateSnapshot<Editor | null>) {
  const editor = ctx.editor;

  if (!editor) {
    return {
      isBold: false,
      canBold: false,
      isItalic: false,
      canItalic: false,
      isQuote: false,
      canQuote: false,
      isList: false,
      canList: false,
      isCode: false,
      canCode: false,
      isParagraph: false,
      isHeading1: false,
      isHeading2: false,
      isHeading3: false,
    };
  }

  return {
    isBold: editor.isActive('bold'),
    canBold: editor.can().chain().toggleBold().run(),

    isItalic: editor.isActive('italic'),
    canItalic: editor.can().chain().toggleItalic().run(),

    isQuote: editor.isActive('blockquote'),
    canQuote: editor.can().chain().toggleBlockquote().run(),

    isList: editor.isActive('bulletList'),
    canList: editor.can().chain().toggleBulletList().run(),

    isCode: editor.isActive('codeBlock'),
    canCode: editor.can().chain().toggleCodeBlock().run(),

    isParagraph: editor.isActive('paragraph'),

    isHeading1: editor.isActive('heading', { level: 1 }),
    isHeading2: editor.isActive('heading', { level: 2 }),
    isHeading3: editor.isActive('heading', { level: 3 }),
  };
}

export type ToolbarState = ReturnType<typeof toolbarStateSelector>;
