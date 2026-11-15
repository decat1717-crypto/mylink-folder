import React from "react";
import { ChevronRight, Trash2, Pin } from "lucide-react";
import { LinkItem } from "@/types/link";
import { LinkIcon } from "@/components/LinkIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface LinkCardProps {
  item: LinkItem;
  onOpen?: (url: string) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
}

export function LinkCard({ item, onOpen, onDelete }: LinkCardProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onOpen) {
      onOpen(item.url);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(item.id, e);
  };

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`block w-full text-left bg-white hover:bg-[#F9FAFB] active:bg-[#F2F4F6] rounded-[20px] border p-4 shadow-xs active:scale-[0.99] transition-all group flex items-center justify-between cursor-pointer ${
        item.isPinned
          ? "border-[#3182F6]/40 bg-gradient-to-r from-blue-50/20 to-white"
          : "border-[#E5E8EB]"
      }`}
    >
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        {/* 아이콘 아바타 (44px, radius-l 14px - design.md list-row 규격) */}
        <div
          className={`w-11 h-11 rounded-[14px] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
            item.isPinned
              ? "bg-[#E8F3FF] text-[#3182F6]"
              : "bg-[#F2F4F6] text-[#4E5968] group-hover:text-[#3182F6]"
          }`}
        >
          <LinkIcon name={item.icon} className="w-5 h-5" />
        </div>

        {/* 텍스트 영역 (label-m 15px font-bold, caption 13px - design.md 규격) */}
        <div className="min-w-0 flex-1 pr-2">
          <div className="flex items-center gap-1.5">
            {item.isPinned && (
              <Badge variant="tossBlue" className="gap-0.5 text-[11px] h-[20px] px-1.5 font-bold">
                <Pin className="w-2.5 h-2.5" />
                대표
              </Badge>
            )}
            <span className="text-[15px] font-bold text-[#191F28] truncate">
              {item.title}
            </span>
          </div>
          <div className="text-[13px] text-[#6B7684] truncate mt-0.5">
            {item.subtitle}
          </div>
        </div>
      </div>

      {/* 우측 슬롯 (삭제 버튼 + 셰브론) */}
      <div className="flex items-center gap-1 shrink-0">
        <Button
          type="button"
          variant="tdsDestructiveGhost"
          size="icon-sm"
          onClick={handleDelete}
          aria-label="링크 삭제"
          title="링크 삭제"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
        <ChevronRight className="w-4 h-4 text-[#8B95A1] group-hover:text-[#3182F6] transition-colors" />
      </div>
    </a>
  );
}
