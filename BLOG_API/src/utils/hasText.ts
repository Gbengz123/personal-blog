export type JSONContent = {
  type?: string;
  text?: string
  content?: JSONContent[] | unknown[] 
}

// Helper function that makes a recursive call to check if a JSONContent node contains text
export default function hasText(node: JSONContent): boolean {
  if (node.type === 'text' && node.text?.trim()) {
    return true;
  }

  if (Array.isArray(node.content)) {
    return node.content.some((cont) => hasText(cont as JSONContent));
  }

  return false;
}