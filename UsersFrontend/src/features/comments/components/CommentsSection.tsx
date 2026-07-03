import { MessageCircle } from 'lucide-react';
import CommentsForm from './CommentsForm';
import { useAuth } from '../../../shared/auth/useAuth';
import {
  getGuestCommentId,
  removeGuestComment,
} from '../../../shared/lib/storage/guest.storage';
import CommentCard from './ui/CommentCard';
import { useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPostComments } from '../api/comments.api';
import Pagination from '../../../shared/components/ui/Pagination';
import { buildQueryString } from '../../../shared/utils/buildQueryString';
import CommentCardSkeleton from '../../../shared/components/ui/Skeleton/CommentCardSkeleton';

interface CommentSectionProps {
  postId: number;
}

const LIMIT = 5;

function CommentsSection({ postId }: CommentSectionProps) {
  const { user, token, logout } = useAuth();
  const queryClient = useQueryClient();
  const [editMode, setEditMode] = useState(false);

  const [page, setPage] = useState(1);

  const guestCommentId = user ? null : getGuestCommentId(postId);

  const commentsQueryKey = [
    'post',
    postId,
    'comments',
    page,
    LIMIT,
    user ? `user:${user.id}` : `guest:${guestCommentId ?? 'none'}`,
  ] as const;

  const { data, isPending, isError } = useQuery({
    queryKey: commentsQueryKey,
    queryFn: () => {
      const query = buildQueryString({
        page,
        limit: LIMIT,
        ...(user ? {} : { guestCommentId: guestCommentId ?? undefined }),
      });
      return getPostComments({ query, postId, token, logout });
    },
  });

  const userComment = data?.userComment ?? undefined;

  // The pinned card only shows on page 1. A comment that's PENDING or
  // REJECTED never comes back from the (APPROVED-only) paginated query
  // anyway, so it only ever needs deduping when it's APPROVED and could
  // legitimately land in the page 1 results too.
  const isFirstPage = page === 1;
  const showPinnedComment = isFirstPage && !!userComment;

  const otherComments = (data?.comments ?? []).filter((c) =>
    isFirstPage ? c.id !== userComment?.id : true
  );

  // Genuine side effect (mutating localStorage).
  useEffect(() => {
    if (!user && guestCommentId !== null && data && !userComment) {
      removeGuestComment(postId);
    }
  }, [user, guestCommentId, userComment, postId, data]);

  if (!userComment && editMode) {
    setEditMode(false);
  }

  // If the user is editing/replying but isn't on page 1 (e.g. they just
  // paginated away), the form/pinned card wouldn't render there anyway —
  // jump them back to page 1 so their edit stays visible.
  if (editMode && !isFirstPage) {
    setPage(1);
  }

  const commentCount = data?.pagination.total ?? 0;

  const handleCommentSubmitted = () => {
    queryClient.invalidateQueries({ queryKey: ['post', postId, 'comments'] });
    // A brand-new comment is always the user's own — bring them to page 1
    // where it's pinned, regardless of where they were paginated to.
    setPage(1);
  };

  return (
    <section>
      <h3
        style={{ fontFamily: 'var(--font-serif)' }}
        className="mb-6 flex items-center gap-2 text-xl font-bold text-foreground"
      >
        <MessageCircle size={20} className="text-accent" />
        {commentCount} {commentCount === 1 ? 'Comment' : 'Comments'}
      </h3>

      <div className="mb-10 space-y-4">
        {showPinnedComment && !editMode && (
          <CommentCard
            comment={userComment!}
            setEditMode={setEditMode}
            isOwner
          />
        )}

        {isPending || isError ? (
          <>
            <CommentCardSkeleton />
            <CommentCardSkeleton />
            <CommentCardSkeleton />
          </>
        ) : (
          otherComments.map((c) => (
            <CommentCard key={c.id} comment={c} isOwner={false} />
          ))
        )}
      </div>

      {data && data.pagination.pages > 1 && (
        <Pagination
          page={page}
          setPageNum={setPage}
          totalPages={data.pagination.pages}
        />
      )}

      {isFirstPage && (!userComment || editMode) && (
        <CommentsForm
          editMode={editMode}
          userComment={userComment ?? null}
          setEditMode={setEditMode}
          postId={postId}
          onSuccess={handleCommentSubmitted}
        />
      )}
    </section>
  );
}

export default CommentsSection;
