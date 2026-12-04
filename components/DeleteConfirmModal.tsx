"use client";

import React, { useEffect } from "react";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  linkTitle: string;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
  isDeleting?: boolean;
}

export function DeleteConfirmModal({
  isOpen,
  linkTitle,
  onClose,
  onConfirm,
  isDeleting = false,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && !isDeleting) {
          onClose();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";

      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "unset";
      };
    }
  }, [isOpen, onClose, isDeleting]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && !isDeleting) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-confirm-title"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 dark:bg-black/70 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-[380px] bg-white dark:bg-[#1B1D22] border border-transparent dark:border-[#2C3039] rounded-[24px] p-6 shadow-2xl space-y-4 animate-in zoom-in-95 duration-200">
        {/* 상단 경고 아이콘 & 제목 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#FEECEE] dark:bg-[#F04452]/15 text-[#F04452] dark:text-[#F87171] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h2
            id="delete-confirm-title"
            className="text-[18px] font-bold text-[#191F28] dark:text-[#F2F4F6]"
          >
            정말 삭제하시겠습니까?
          </h2>
        </div>

        {/* 삭제 대상 링크 이름 표시 */}
        <div className="bg-[#F9FAFB] dark:bg-[#101012] border border-[#E5E8EB] dark:border-[#2C3039] rounded-[14px] p-3">
          <span className="text-[12px] text-[#8B95A1] block font-medium mb-1">
            삭제할 링크
          </span>
          <p className="text-[14px] font-bold text-[#333D4B] dark:text-[#F2F4F6] truncate">
            {linkTitle || "선택한 링크"}
          </p>
        </div>

        {/* 경고 문구 (빨간색) */}
        <p className="text-[13px] font-semibold text-[#F04452] dark:text-[#F87171]">
          이 작업은 되돌릴 수 없습니다
        </p>

        {/* 버튼 영역 [취소] [삭제하기] */}
        <div className="flex items-center gap-2 pt-2">
          <Button
            type="button"
            variant="tdsSecondary"
            size="m"
            onClick={onClose}
            disabled={isDeleting}
            className="flex-1"
          >
            취소
          </Button>
          <Button
            type="button"
            variant="tdsDanger"
            size="m"
            onClick={onConfirm}
            disabled={isDeleting}
            className="flex-1 gap-1.5"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>삭제 중...</span>
              </>
            ) : (
              "삭제하기"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
