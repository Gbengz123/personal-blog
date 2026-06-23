import { appAlert } from '../lib/toasts/appAlert';
import type { AppError } from './error.types';


function handleError(error: unknown) {
  const err = error as AppError;

  //dismiss previous toasts

  switch (err.type) {
    case 'api':
      appAlert.dismiss();
      appAlert.error(err.message, Infinity);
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
      appAlert.dismiss();
      appAlert.error(err.message, Infinity);
      break;

    case 'unauthorized':
      appAlert.dismiss();
      appAlert.error(err.message, 5000);
      break;

    case 'unknown':
      appAlert.error(err.message, Infinity);
      console.error(`Unknown error: ${err.message}`);
      break;

    default: {
      const exhaustiveCheck: never = err;
      return exhaustiveCheck;
    }
  }
}

export default handleError;