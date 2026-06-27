export default function getInitials(name: string): string {
  if (!name) return '';

  const trimmed = name.trim();

  // If it looks like a full name (has space)
  if (trimmed.includes(' ')) {
    return trimmed
      .split(' ')
      .filter(Boolean)
      .slice(0, 2) // only first + last name
      .map((part) => part[0].toUpperCase())
      .join('');
  }

  // Otherwise treat as username
  return trimmed[0].toUpperCase();
}
