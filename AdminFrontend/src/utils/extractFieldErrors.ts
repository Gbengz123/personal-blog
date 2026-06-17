function extractFieldErrors(fieldErrors: Record<string, string[]>) {
  return Object.entries(fieldErrors)
    .filter(([field]) => field !== 'contentText')
    .map(([, errors]) => errors[0])
    .filter(Boolean);
}

export default extractFieldErrors;
