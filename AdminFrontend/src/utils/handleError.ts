import { toast } from 'sonner';
import { appAlert } from '../lib/toast/appAlert';
import type { AppError } from '../types/errorTypes';

function handleError(error: unknown) {
  const err = error as AppError;

  //dismiss previous toasts
  toast.dismiss();

  switch (err.type) {
    case 'api':
      console.error(`API error: ${err.message}`);
      break;

    case 'api-authentication':
      console.error(`Authentication error: ${err.message}`);
      break;

    case 'api-validation':
      console.error(`API validation error: ${err.message}`);
      console.error(err.errors);
      break;

    case 'client-validation':
      console.error(`Client validation error: ${err.message}`);
      console.error(err.fieldErrors);
      break;

    case 'validation-issues':
      console.error(`Validation issues: ${err.message}`);
      console.error(err.issues);
      break;

    case 'network':
      appAlert.error(err.message);
      break;

    case 'unauthorized':
      appAlert.error(err.message);
      break;

    case 'unknown':
      console.error(`Unknown error: ${err.message}`);
      break;

    default: {
      const exhaustiveCheck: never = err;
      return exhaustiveCheck;
    }
  }
}

export default handleError;
