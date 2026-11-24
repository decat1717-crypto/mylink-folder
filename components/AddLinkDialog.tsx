"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddLinkForm, type LinkFormValues } from "@/components/AddLinkForm";

interface AddLinkDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAddLink: (data: LinkFormValues) => void | Promise<void>;
  isSubmitting?: boolean;
}

export function AddLinkDialog({
  isOpen,
  onClose,
  onAddLink,
  isSubmitting = false,
}: AddLinkDialogProps) {
  useEffect(() => {
    if (isOpen) {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleSubmit = (values: LinkFormValues) => {
    onAddLink(values);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-link-title"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-[400px] bg-white rounded-[24px] p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
        {/* 상단 헤더 */}
        <div className="flex items-center justify-between pb-2 border-b border-[#F2F4F6]">
          <div>
            <h2 id="add-link-title" className="text-[18px] font-bold text-[#191F28]">
              새 링크 추가
            </h2>
            <p className="text-[13px] text-[#6B7684] mt-0.5">
              등록할 링크의 제목과 주소를 입력해 주세요.
            </p>
          </div>
          <Button
            type="button"
            variant="tdsGhost"
            size="icon-sm"
            onClick={onClose}
            aria-label="닫기"
            className="-mr-1 text-[#8B95A1] hover:text-[#191F28]"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* 링크 추가 폼: 입력 칸 2개 (링크 제목, 링크 주소) + 추가하기 버튼 */}
        <AddLinkForm onSubmit={handleSubmit} onCancel={onClose} isSubmitting={isSubmitting} />
      </div>
    </div>
  );
}
