import Toast from '../../components/dashboard/ui/post_editor/Toast';
import { toast } from 'sonner';

type ToastVariant = 'success' | 'warning' | 'destructive' | 'info' | 'loading';

type ShowToastOptions = {
  message: string;
  variant: ToastVariant;
  duration?: number;
  loadingId?: string | number;
};

// This is to keep track and clear post error Toasts (e.g when moving through, routes)
const postErrorToastIds = new Set<string | number>();
export function dismissPostErrorToasts() {
  postErrorToastIds.forEach((id) => toast.dismiss(id));
  postErrorToastIds.clear();
}

function showToast({ message, variant, duration = 4000 }: ShowToastOptions) {
  return toast.custom(
    (id) => <Toast message={message} toastId={id} variant={variant} />,
    {
      duration,
      toasterId: 'editor',
    }
  );
}

// Toast for post status
const postToast = {
  error: (message: string) => {
    const id = showToast({
      message,
      variant: 'destructive',
      duration: Infinity,
    });
    postErrorToastIds.add(id); // Keep track of id so we can dismiss
    return id;
  },

  success: (message: string) => showToast({ message, variant: 'success' }),

  warning: (message: string) =>
    showToast({ message, variant: 'warning', duration: 6000 }),

  info: (message: string) => showToast({ message, variant: 'info' }),

  loading: (message: string) => showToast({ message, variant: 'loading' }),
};

export default postToast;
