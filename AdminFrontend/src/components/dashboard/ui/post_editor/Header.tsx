import type { SavePost } from '../../../../types/postTypes';
import { useAuth } from '../../../../context/auth/AuthContext';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Mode } from '../../../../pages/dashboard/page_content/EditPostPage';
import Button from '../../../ui/Button';
import { ArrowLeft, Globe } from 'lucide-react';
import { generateText } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {
  useCreatePostMutation,
  useUpdatePostMutation,
} from '../../../../api/posts/posts.mutation';
import hasText from '../../../../utils/hasText';

interface HeaderProps {
  mode: Mode;
  post: SavePost;
}

function Header({ post, mode }: HeaderProps) {
  const { id } = useParams();
  const { logout, token } = useAuth();
  const navigate = useNavigate();

  const createPostMutation = useCreatePostMutation();
  const updatePostMutation = useUpdatePostMutation();

  function submitPost() {
    const payload: SavePost = {
      ...post,
      contentText: hasText(post.content)
        ? generateText(post.content, [StarterKit])
        : '',
    };

    if (mode === 'edit' && id) {
      updatePostMutation.mutate({
        id,
        token,
        logout,
        post: payload,
      });
    } else {
      createPostMutation.mutate(
        {
          token,
          logout,
          post: payload,
        },
        {
          onSuccess: () => {
            navigate('/posts');
          },
        }
      );
    }
  }

  return (
    <div className="flex items-center justify-between gap-4">
      <Link to="/posts">
        <button className="group flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground cursor-pointer">
          <ArrowLeft
            size={15}
            className="transition-transform group-hover:-translate-x-0.5"
          />
          Back to Posts
        </button>
      </Link>

      <div className="flex items-center gap-2">
        {mode === 'edit' && (
          <span className="hidden text-xs text-muted-foreground sm:block">
            Last saved: May 18, 2025 at 3:42 PM
          </span>
        )}

        <Button
          variant="accent"
          size="sm"
          onClick={submitPost}
          disabled={
            createPostMutation.isPending || updatePostMutation.isPending
          }
        >
          <Globe size={14} />
          {mode === 'edit' ? 'Update Post' : 'Create Post'}
        </Button>
      </div>
    </div>
  );
}

export default Header;
