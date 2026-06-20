export default function paginationRange(page: number, limit: number, total) {
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  return { start, end };
}
