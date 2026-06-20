import { appAlert } from './toast/appAlert';
import type { AppError } from '../types/errorTypes';
import { toast } from 'sonner';

function handleError(error: unknown) {
  const err = error as AppError;

  //dismiss previous toasts

  switch (err.type) {
    case 'api':
      toast.dismiss();
      appAlert.error(err.message);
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
      toast.dismiss();
      appAlert.error(err.message);
      break;

    case 'unauthorized':
      toast.dismiss();
      appAlert.error(err.message);
      break;

    case 'unknown':
      appAlert.error(err.message);
      console.error(`Unknown error: ${err.message}`);
      break;

    default: {
      const exhaustiveCheck: never = err;
      return exhaustiveCheck;
    }
  }
}

export default handleError;
