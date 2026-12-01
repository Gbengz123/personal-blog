function extractFieldErrors(fieldErrors: Record<string, string[] | undefined>) {
  return Object.entries(fieldErrors)
    .filter(([field]) => field !== 'contentText')
    .map(([, errors]) => errors?.[0])
    .filter((error): error is string => Boolean(error));
}

export default extractFieldErrors;
