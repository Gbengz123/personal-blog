import { useParams } from 'react-router-dom';
import { useAuth } from '../../../context/auth/AuthContext';
import { useQuery } from '@tanstack/react-query';
import PostEditor from '../../../components/dashboard/ui/post_editor/PostEditor';
import { getSavePost } from '../../../api/posts/posts.api';
import { PostEditorSkeleton } from '../../../components/dashboard/ui/post_editor/PostEditorSkeleton';

export type Mode = 'edit' | 'create';

function EditPostPage({ mode }: { mode: Mode }) {
  const { token, logout } = useAuth();
  const { id } = useParams();

  const {
    data: postData,
    isError,
    isSuccess,
  } = useQuery({
    queryKey: ['post', id],
    queryFn: () => getSavePost({ id: id ?? '', token, logout }),
    enabled: mode === 'edit',
  });

  const isEditReady = mode === 'create' || (mode === 'edit' && isSuccess);

  return (
    <>
      {!isEditReady || isError || !postData ? (
        <PostEditorSkeleton />
      ) : (
        <PostEditor mode={mode} postData={postData} />
      )}
    </>
  );
}

export default EditPostPage;
