import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import ErrorFallback from './ErrorFallback';

// wrapper that reads the route error using useRouteError() and passes it to ErrorFallback
export default function RouteErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <ErrorFallback
        error={
          new Error(
            error.data?.message ??
              error.statusText ??
              `Request failed with status ${error.status}`
          )
        }
      />
    );
  }

  return (
    <ErrorFallback
      error={error instanceof Error ? error : new Error('Unknown error')}
    />
  );
}
