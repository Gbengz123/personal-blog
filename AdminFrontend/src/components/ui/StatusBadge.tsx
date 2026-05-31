import Badge from './Badge';

export default function StatusBadge({
  status,
}: {
  status: 'published' | 'draft';
}) {
  if (status === 'published') return <Badge variant="success">Published</Badge>;
  return <Badge variant="warning">Draft</Badge>;
}
