import React from "react";
import { Share2, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TopAppBarProps {
  handle: string;
  onOpenQr: () => void;
  onCopyLink: () => void;
}

export function TopAppBar({ handle, onOpenQr, onCopyLink }: TopAppBarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#F9FAFB]/90 backdrop-blur-md border-b border-[#E5E8EB]">
      <div className="max-w-[520px] mx-auto h-14 px-5 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-[17px] font-bold text-[#191F28] tracking-tight">
            @{handle}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="tdsGhost"
            size="icon"
            onClick={onOpenQr}
            aria-label="QR 코드 보기"
            title="QR 코드 보기"
          >
            <QrCode className="w-5 h-5 text-[#4E5968]" />
          </Button>
          <Button
            type="button"
            variant="tdsGhost"
            size="icon"
            onClick={onCopyLink}
            aria-label="링크 복사하기"
            title="링크 복사하기"
          >
            <Share2 className="w-5 h-5 text-[#4E5968]" />
          </Button>
        </div>
      </div>
    </header>
  );
}
