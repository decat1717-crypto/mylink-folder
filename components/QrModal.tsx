import React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
  shareUrl: string;
}

export function QrModal({ isOpen, onClose, shareUrl }: QrModalProps) {
  if (!isOpen) return null;

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
    shareUrl || "https://example.com"
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-[360px] bg-white dark:bg-[#1B1D22] border border-transparent dark:border-[#2C3039] rounded-[24px] p-6 shadow-2xl text-center space-y-4">
        <Button
          type="button"
          variant="tdsGhost"
          size="icon-sm"
          onClick={onClose}
          className="absolute top-4 right-4"
          aria-label="닫기"
        >
          <X className="w-5 h-5 text-[#8B95A1]" />
        </Button>

        <div className="pt-2">
          <h2 className="text-[19px] font-bold text-[#191F28] dark:text-[#F2F4F6]">프로필 QR 코드</h2>
          <p className="text-[14px] text-[#6B7684] dark:text-[#8B95A1] mt-1">
            스마트폰 카메라로 스캔하면 바로 열 수 있어요.
          </p>
        </div>

        <div className="p-4 bg-[#F9FAFB] dark:bg-white rounded-[20px] border border-[#E5E8EB] dark:border-[#2C3039] inline-block">
          <img
            src={qrImageUrl}
            alt="프로필 QR 코드"
            className="w-44 h-44 object-contain mx-auto"
          />
        </div>

        <Button
          type="button"
          variant="tdsSecondary"
          size="l"
          onClick={onClose}
          className="w-full text-[#191F28] dark:text-[#F2F4F6]"
        >
          닫기
        </Button>
      </div>
    </div>
  );
}
