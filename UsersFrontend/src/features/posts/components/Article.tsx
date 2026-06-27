import { generateHTML } from '@tiptap/html';
import StarterKit from '@tiptap/starter-kit';
import DOMPurify from 'dompurify';

function Article({ postContent }: { postContent: Record<string, unknown> }) {
  const html = generateHTML(postContent, [StarterKit]);
  const safeHtml = DOMPurify.sanitize(html);

  return <article className='ProseMirror pb-10' dangerouslySetInnerHTML={{ __html: safeHtml }}/>;
}

export default Article;
