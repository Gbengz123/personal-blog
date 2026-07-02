import type { Comment } from '../../../shared/types/comment';
import { MessageCircle } from 'lucide-react';
import CommentsForm from './CommentsForm';
import { useAuth } from '../../../shared/auth/useAuth';
import { getGuestCommentId } from '../../../shared/lib/storage/guest.storage';
import CommentCard from './ui/CommentCard';
import { useEffect, useState } from 'react';
import { removeGuestComment } from '../../../shared/lib/storage/guest.storage';

interface CommentSectionProps {
  comments: Comment[];
  commentCount: number;
  postId: number;
}

function CommentsSection({
  comments,
  commentCount,
  postId,
}: CommentSectionProps) {
  const { user } = useAuth();
  const [editMode, setEditMode] = useState(false);

  const guestCommentId = getGuestCommentId(postId);

  const userComment = comments.find((c) =>
    user ? c.user?.id === user.id : c.id === guestCommentId
  );

  console.log(userComment, editMode);

  const otherComments = comments.filter(
    (c) => c !== userComment && c.status === 'APPROVED'
  );

  useEffect(() => {
    // Delete from localstorage if deleted from db
    if (!user && guestCommentId && !userComment) {
      removeGuestComment(postId);
    }
  }, [user, guestCommentId, userComment, postId]);

  return (
    <section>
      <h3
        style={{ fontFamily: 'var(--font-serif)' }}
        className="mb-6 flex items-center gap-2 text-xl font-bold text-foreground"
      >
        <MessageCircle size={20} className="text-accent" />
        {commentCount} Comments
      </h3>

      {/* Comment List */}
      <div className="mb-10 space-y-4">
        {userComment && !editMode && (
          <CommentCard
            comment={userComment}
            setEditMode={setEditMode}
            isOwner
          />
        )}
        {otherComments.map((c) => (
          <CommentCard key={c.id} comment={c} isOwner={false} />
        ))}
      </div>

      {/* Add Comment */}
      {(!userComment || editMode) && (
        <CommentsForm
          editMode={editMode}
          userComment={userComment}
          setEditMode={setEditMode}
        />
      )}
    </section>
  );
}

export default CommentsSection;
