const STORAGE_KEY = 'guest-comments';

type GuestComments = Record<number, number>;

export function getGuestComments(): GuestComments {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) return {};

  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveGuestComment(postId: number, commentId: number) {
  const comments = getGuestComments();

  comments[postId] = commentId;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

export function hasGuestComment(postId: number) {
  return !!getGuestComments()[postId];
}

export function getGuestCommentId(postId: number): number | null {
  return getGuestComments()[postId] ?? null;
}

export function removeGuestComment(postId: number) {
  const comments = getGuestComments();

  delete comments[postId];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}