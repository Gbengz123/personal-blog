import { useParams } from 'react-router-dom';
import { useAuth } from '../../../context/auth/AuthContext';
import { useQuery } from '@tanstack/react-query';
import PostEditor from '../../../components/dashboard/ui/post_editor/PostEditor';
import { getSavePost } from '../../../api/posts/posts.api';

export type Mode = 'edit' | 'create';

function EditPostPage({ mode }: { mode: Mode }) {
  const { token, logout } = useAuth();
  const { id } = useParams();

  const {
    data: postData,
    error,
    isSuccess,
  } = useQuery({
    queryKey: ['post', id],
    queryFn: () => getSavePost({ id, token, logout }),
    enabled: mode === 'edit',
  });

  if (error) console.error(error.message);

  const isEditReady = mode === 'create' || (mode === 'edit' && isSuccess);

  if (!isEditReady) return <div>...loading</div>;

  return (
    <div>
      <PostEditor mode={mode} postData={postData} />
    </div>
  );
}

export default EditPostPage;
