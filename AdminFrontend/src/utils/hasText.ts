import type { JSONContent } from '@tiptap/react';

// Helper function that makes a recursive call to check if a JSONContent node contains text
export default function hasText(node: JSONContent): boolean {
  if (node.type === 'text' && node.text?.trim()) {
    return true;
  }

  if (Array.isArray(node.content)) {
    return node.content.some(hasText);
  }

  return false;
}
