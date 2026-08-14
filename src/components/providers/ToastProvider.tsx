"use client";

import { type ReactNode } from "react";
import { ToastContext, useToastState } from "@/hooks/useToast";
import { Toast } from "@/components/ui/Toast";

export function ToastProvider({ children }: { children: ReactNode }) {
  const toast = useToastState();

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <Toast message={toast.message} visible={toast.visible} />
    </ToastContext.Provider>
  );
}
