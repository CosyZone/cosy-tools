import type { ToastOptions, ToastState } from "../types/toast.ts";

type ToastListener = () => void;

let toasts: ToastState[] = [];
let toastId = 0;
const listeners = new Set<ToastListener>();

function notify() {
  for (const fn of listeners) fn();
}

function dismiss(id: number) {
  const index = toasts.findIndex((t) => t.id === id);
  if (index === -1) return;
  toasts = toasts.map((t) => (t.id === id ? { ...t, visible: false } : t));
  notify();
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    notify();
  }, 300);
}

export function useToast() {
  const show = (options: ToastOptions) => {
    const id = toastId++;
    toasts = [
      ...toasts,
      {
        id,
        message: options.message,
        type: options.type || "info",
        visible: true,
        shake: options.shake || false,
      },
    ];
    notify();
    setTimeout(() => dismiss(id), options.duration || 3000);
  };

  const remove = (id: number) => dismiss(id);

  const subscribe = (fn: ToastListener) => {
    listeners.add(fn);
    fn();
    return () => {
      listeners.delete(fn);
    };
  };

  const getToasts = () => toasts;

  return { show, remove, subscribe, getToasts };
}
