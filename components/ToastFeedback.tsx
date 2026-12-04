import React from "react";
import { Check } from "lucide-react";

interface ToastFeedbackProps {
  show: boolean;
  message?: string;
}

export function ToastFeedback({
  show,
  message = "프로필 링크가 복사되었어요",
}: ToastFeedbackProps) {
  if (!show) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#191F28] dark:bg-[#252830] dark:border dark:border-[#2C3039] text-white rounded-[14px] shadow-lg text-[14px] font-medium animate-in fade-in slide-in-from-bottom-2 duration-150">
      <div className="w-5 h-5 rounded-full bg-[#1a7f4b] flex items-center justify-center text-white shrink-0">
        <Check className="w-3.5 h-3.5 stroke-[3]" />
      </div>
      <span>{message}</span>
    </div>
  );
}
