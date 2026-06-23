import { toast } from 'sonner';
import { AlertBanner } from '../../components/ui/AlertBanner';
import type { BannerVariant } from '../../components/ui/AlertBanner';

function showToast(
  message: string,
  variant: BannerVariant ,
  close?: boolean,
  duration?: number
) {
  return toast.custom(
    (id) => (
      <AlertBanner
        message={message}
        variant={variant}
        toastId={id}
        close={close}
      />
    ),
    {
      toasterId: 'banner',
      duration,
    }
  );
}
export const appAlert = {
  success: (message: string) => showToast(message, 'success'),

  error: (message: string, duration: number) => showToast(message, 'destructive', true, duration),

  warning: (message: string) => showToast(message, 'warning'),

  info: (message: string) => showToast(message, 'info'),

  dismiss: toast.dismiss,
};