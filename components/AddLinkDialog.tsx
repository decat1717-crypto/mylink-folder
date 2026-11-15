import React, { useState } from "react";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface AddLinkDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onAddLink: (data: {
    title: string;
    subtitle: string;
    url: string;
    category: string;
  }) => void;
}

export function AddLinkDialog({
  isOpen,
  onClose,
  onAddLink,
}: AddLinkDialogProps) {
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("social");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    onAddLink({
      title: title.trim(),
      subtitle: subtitle.trim(),
      url: url.trim(),
      category,
    });

    setTitle("");
    setSubtitle("");
    setUrl("");
    setCategory("social");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-[390px] bg-white rounded-[24px] p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-[#F2F4F6]">
          <h3 className="text-[18px] font-bold text-[#191F28]">새 링크 추가</h3>
          <Button
            type="button"
            variant="tdsGhost"
            size="icon-sm"
            onClick={onClose}
            aria-label="닫기"
          >
            <X className="w-5 h-5 text-[#8B95A1]" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[13px] font-semibold text-[#4E5968] mb-1.5">
              카테고리
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full h-12 px-3 rounded-[12px] bg-[#F9FAFB] border border-[#E5E8EB] text-[14px] text-[#191F28] focus:border-[#3182F6] focus:bg-white focus:outline-none transition-all"
            >
              <option value="social">SNS (유튜브, 인스타 등)</option>
              <option value="portfolio">포트폴리오</option>
              <option value="blog">블로그 / 글</option>
              <option value="dev">개발 / 깃허브</option>
              <option value="newsletter">뉴스레터</option>
              <option value="community">커뮤니티</option>
              <option value="contact">문의 / 1:1 커피챗</option>
            </select>
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-[#4E5968] mb-1.5">
              링크 제목 <span className="text-[#3182F6]">*</span>
            </label>
            <Input
              type="text"
              required
              placeholder="예: 유튜브 채널 (Daeun Daily)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-[#4E5968] mb-1.5">
              보조 설명 (선택)
            </label>
            <Input
              type="text"
              placeholder="예: 매주 목요일 19시 브이로그 업로드"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-[13px] font-semibold text-[#4E5968] mb-1.5">
              목적지 URL <span className="text-[#3182F6]">*</span>
            </label>
            <Input
              type="text"
              required
              placeholder="https://..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          </div>

          <div className="pt-2 flex gap-2">
            <Button
              type="button"
              variant="tdsSecondary"
              size="l"
              onClick={onClose}
              className="flex-1"
            >
              취소
            </Button>
            <Button
              type="submit"
              variant="tdsPrimary"
              size="l"
              className="flex-1"
            >
              추가하기
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
