import { useCallback, useEffect, useRef, useState } from 'react';

interface ToastState {
  message: string;
  visible: boolean;
}

interface UseToastReturn {
  toast: ToastState;
  showToast: (message: string) => void;
}

export function useToast(): UseToastReturn {
  const [toast, setToast] = useState<ToastState>({ message: '', visible: false });
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
    setToast({ message, visible: true });
    timerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
      timerRef.current = null;
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  return { toast, showToast };
}
