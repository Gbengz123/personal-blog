import type { Editor } from '@tiptap/core';
import type { EditorStateSnapshot } from '@tiptap/react';

export function toolbarStateSelector(ctx: EditorStateSnapshot<Editor>) {
  return {
    isBold: ctx.editor.isActive('bold'),
    canBold: ctx.editor.can().chain().toggleBold().run(),

    isItalic: ctx.editor.isActive('italic'),
    canItalic: ctx.editor.can().chain().toggleItalic().run(),

    isQuote: ctx.editor.isActive('blockquote'),
    canQuote: ctx.editor.can().chain().toggleBlockquote().run(),

    isList: ctx.editor.isActive('bulletList'),
    canList: ctx.editor.can().chain().toggleBulletList().run(),

    isCode: ctx.editor.isActive('codeBlock'),
    canCode: ctx.editor.can().chain().toggleCodeBlock().run(),

    isParagraph: ctx.editor.isActive('paragraph'),

    isHeading1: ctx.editor.isActive('heading', { level: 1 }),
    isHeading2: ctx.editor.isActive('heading', { level: 2 }),
    isHeading3: ctx.editor.isActive('heading', { level: 3 }),
  };
}

export type ToolbarState = ReturnType<typeof toolbarStateSelector>;
