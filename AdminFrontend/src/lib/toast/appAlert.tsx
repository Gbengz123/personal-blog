import { toast } from 'sonner';
import { AlertBanner } from '../../components/ui/AlertBanner';

type AlertVariant = 'success' | 'destructive' | 'warning' | 'info';

function showToast(message: string, variant: AlertVariant, duration?: number) {
  return toast.custom(
    () => <AlertBanner message={message} variant={variant} />,
    {
      toasterId: 'banner',
      duration,
    }
  );
}

export const appAlert = {
  success: (message: string) => showToast(message, 'success'),

  error: (message: string) => showToast(message, 'destructive', Infinity),

  warning: (message: string) => showToast(message, 'warning'),

  info: (message: string) => showToast(message, 'info'),

  dismiss: toast.dismiss,
};
