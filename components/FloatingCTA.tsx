"use client";

import React from "react";
import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FloatingCTAProps {
  onCopyLink: () => void;
}

export function FloatingCTA({ onCopyLink }: FloatingCTAProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
      <div className="h-8 bg-gradient-to-t from-[#F9FAFB] dark:from-[#101012] to-transparent" />
      <div className="bg-[#F9FAFB] dark:bg-[#101012] px-5 pb-5 pt-1 pointer-events-auto">
        <div className="max-w-[520px] mx-auto">
          <Button
            type="button"
            variant="tdsPrimary"
            size="xl"
            onClick={onCopyLink}
            className="w-full shadow-md"
          >
            <Share2 className="w-5 h-5" />
            내 링크 복사해서 공유하기
          </Button>
        </div>
      </div>
    </div>
  );
}
