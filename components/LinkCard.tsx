"use client";

import React, { useState } from "react";
import {
  ChevronRight,
  Pin,
  Pencil,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Eye,
} from "lucide-react";
import { LinkItem, getChannelEmoji } from "@/types/link";
import { LinkIcon } from "@/components/LinkIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { linkFormSchema } from "@/lib/validations/link";

interface LinkCardProps {
  item: LinkItem;
  readOnly?: boolean;
  onOpen?: (url: string) => void;
  onLinkClick?: (item: LinkItem) => void;
  onUpdate?: (id: string, values: { title: string; url: string }) => Promise<void>;
  onDeleteRequest?: (item: LinkItem) => void;
}

export function LinkCard({ item, readOnly = false, onOpen, onLinkClick, onUpdate, onDeleteRequest }: LinkCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(item.title);
  const [url, setUrl] = useState(item.url);
  const [errors, setErrors] = useState<{ title?: string; url?: string }>({});
  const [touched, setTouched] = useState<{ title?: boolean; url?: boolean }>({});
  const [isSaving, setIsSaving] = useState(false);

  // 개별 필드 유효성 검사 (새 링크 추가 폼과 100% 동일한 검증 로직)
  const validateField = (field: "title" | "url", value: string) => {
    const rawData = {
      title: field === "title" ? value : title,
      url: field === "url" ? value : url,
    };

    const result = linkFormSchema.safeParse(rawData);

    if (!result.success) {
      const fieldError = result.error.issues.find((err) => err.path[0] === field);
      setErrors((prev) => ({
        ...prev,
        [field]: fieldError ? fieldError.message : undefined,
      }));
    } else {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    setTouched((prev) => ({ ...prev, title: true }));
    validateField("title", val);
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUrl(val);
    setTouched((prev) => ({ ...prev, url: true }));
    validateField("url", val);
  };

  const handleBlur = (field: "title" | "url") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, field === "title" ? title : url);
  };

  const handleStartEdit = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setTitle(item.title);
    setUrl(item.url);
    setErrors({});
    setTouched({});
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setTitle(item.title);
    setUrl(item.url);
    setErrors({});
    setTouched({});
    setIsEditing(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ title: true, url: true });

    // Zod 스키마 검증 (추가 폼과 100% 동일)
    const result = linkFormSchema.safeParse({ title, url });

    if (!result.success) {
      const fieldErrors: { title?: string; url?: string } = {};
      result.error.issues.forEach((err) => {
        const fieldName = err.path[0] as "title" | "url";
        if (!fieldErrors[fieldName]) {
          fieldErrors[fieldName] = err.message;
        }
      });
      setErrors(fieldErrors);
      return; // 검증 실패 시 업데이트를 절대 진행하지 않고 즉시 리턴
    }

    if (!onUpdate) {
      setIsEditing(false);
      return;
    }

    try {
      setIsSaving(true);
      await onUpdate(item.id, {
        title: result.data.title,
        url: result.data.url,
      });
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to update link", err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onDeleteRequest) {
      onDeleteRequest(item);
    }
  };

  const handleClickLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onLinkClick) {
      onLinkClick(item);
    }
    if (onOpen) {
      onOpen(item.url);
    }
  };

  const channelEmoji = getChannelEmoji(item);

  // 1. 인라인 편집 모드 UI (새 링크 추가 폼과 완전히 동일한 UI & 검증 피드백)
  if (isEditing) {
    const isTitleError = (touched.title || !!errors.title) && !!errors.title;
    const isUrlError = (touched.url || !!errors.url) && !!errors.url;
    const isTitleSuccess = !errors.title && title.trim().length > 0;
    const isUrlSuccess = !errors.url && url.trim().length > 0;

    return (
      <div className="w-full bg-white dark:bg-[#1B1D22] rounded-[20px] border-2 border-[#3182F6] p-4.5 shadow-md space-y-4 animate-in fade-in zoom-in-98 duration-150">
        <div className="flex items-center justify-between pb-2 border-b border-[#F2F4F6] dark:border-[#252830]">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#E8F3FF] dark:bg-[#3182F6]/20 text-[#3182F6] dark:text-[#60A5FA] flex items-center justify-center">
              <Pencil className="w-3.5 h-3.5" />
            </span>
            <span className="text-[15px] font-bold text-[#191F28] dark:text-[#F2F4F6]">
              링크 수정
            </span>
          </div>
          <span className="text-[12px] font-medium text-[#3182F6] dark:text-[#60A5FA] bg-[#E8F3FF] dark:bg-[#3182F6]/15 px-2 py-0.5 rounded-full">
            인라인 편집
          </span>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          {/* 1. 링크 제목 입력칸 (새 링크 추가 폼과 100% 동일) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor={`edit-title-${item.id}`}
                className="block text-[14px] font-semibold text-[#333D4B] dark:text-[#D1D6DB]"
              >
                링크 제목 <span className="text-[#3182F6]">*</span>
              </label>
              <span
                className={`text-[11px] ${
                  title.length > 40 ? "text-[#F04452] font-bold" : "text-[#8B95A1]"
                }`}
              >
                {title.length}/40자
              </span>
            </div>
            <div className="relative">
              <Input
                id={`edit-title-${item.id}`}
                type="text"
                maxLength={40}
                placeholder="예: 내 유튜브 채널, 포트폴리오"
                value={title}
                onChange={handleTitleChange}
                onBlur={() => handleBlur("title")}
                disabled={isSaving}
                className={
                  isTitleError
                    ? "border-[#F04452] bg-[#FFF5F5] dark:bg-[#F04452]/10 focus:border-[#F04452]"
                    : isTitleSuccess
                    ? "border-[#3182F6] pr-10"
                    : ""
                }
              />
              {isTitleSuccess && (
                <CheckCircle2 className="w-4 h-4 text-[#3182F6] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              )}
            </div>
            {isTitleError && (
              <p className="flex items-center gap-1 text-[12px] text-[#F04452] mt-1 animate-in fade-in duration-150">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.title}</span>
              </p>
            )}
          </div>

          {/* 2. 링크 주소 입력칸 (새 링크 추가 폼과 100% 동일) */}
          <div className="space-y-1.5">
            <label
              htmlFor={`edit-url-${item.id}`}
              className="block text-[14px] font-semibold text-[#333D4B] dark:text-[#D1D6DB]"
            >
              링크 주소 <span className="text-[#3182F6]">*</span>
            </label>
            <div className="relative">
              <Input
                id={`edit-url-${item.id}`}
                type="text"
                placeholder="예: https://youtube.com/@creative_daeun"
                value={url}
                onChange={handleUrlChange}
                onBlur={() => handleBlur("url")}
                disabled={isSaving}
                className={
                  isUrlError
                    ? "border-[#F04452] bg-[#FFF5F5] dark:bg-[#F04452]/10 focus:border-[#F04452]"
                    : isUrlSuccess
                    ? "border-[#3182F6] pr-10"
                    : ""
                }
              />
              {isUrlSuccess && (
                <CheckCircle2 className="w-4 h-4 text-[#3182F6] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              )}
            </div>
            {isUrlError ? (
              <p className="flex items-center gap-1 text-[12px] text-[#F04452] mt-1 animate-in fade-in duration-150">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.url}</span>
              </p>
            ) : (
              <p className="text-[12px] text-[#8B95A1] mt-1">
                💡 https:// 를 입력하지 않아도 자동으로 연결돼요.
              </p>
            )}
          </div>

          {/* 3. 하단 취소 / 저장 버튼 */}
          <div className="flex items-center justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="tdsSecondary"
              size="m"
              onClick={handleCancelEdit}
              disabled={isSaving}
              className="px-4"
            >
              취소
            </Button>
            <Button
              type="submit"
              variant="tdsPrimary"
              size="m"
              disabled={isSaving}
              className="px-4 gap-1.5"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>저장 중...</span>
                </>
              ) : (
                "저장"
              )}
            </Button>
          </div>
        </form>
      </div>
    );
  }

  // 2. 일반 카드 모드 UI (수정/삭제 버튼 항상 표시)
  return (
    <div
      className={`w-full bg-white dark:bg-[#1B1D22] hover:bg-[#F9FAFB] dark:hover:bg-[#22252C] active:bg-[#F2F4F6] dark:active:bg-[#252830] rounded-[20px] border p-4 shadow-xs transition-all flex items-center justify-between gap-2.5 ${
        item.isPinned
          ? "border-[#3182F6]/40 bg-gradient-to-r from-blue-50/20 to-white dark:from-[#3182F6]/10 dark:to-[#1B1D22]"
          : "border-[#E5E8EB] dark:border-[#2C3039]"
      }`}
    >
      {/* 링크 본문 영역 (클릭 시 해당 링크로 이동) */}
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClickLink}
        className="flex items-center gap-3.5 min-w-0 flex-1 group cursor-pointer"
      >
        {/* 아이콘 아바타 */}
        <div
          className={`w-11 h-11 rounded-[14px] flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
            item.isPinned
              ? "bg-[#E8F3FF] dark:bg-[#3182F6]/20 text-[#3182F6] dark:text-[#60A5FA]"
              : "bg-[#F2F4F6] dark:bg-[#252830] text-[#4E5968] dark:text-[#B0B8C1] group-hover:text-[#3182F6] dark:group-hover:text-[#60A5FA]"
          }`}
        >
          <LinkIcon name={item.icon} className="w-5 h-5" />
        </div>

        {/* 텍스트 영역 */}
        <div className="min-w-0 flex-1 pr-1">
          <div className="flex items-center gap-1.5">
            {item.isPinned && (
              <Badge
                variant="tossBlue"
                className="gap-0.5 text-[11px] h-[20px] px-1.5 font-bold"
              >
                <Pin className="w-2.5 h-2.5" />
                대표
              </Badge>
            )}
            <span className="text-[15px] font-bold text-[#191F28] dark:text-[#F2F4F6] group-hover:text-[#3182F6] dark:group-hover:text-[#60A5FA] transition-colors truncate">
              {item.title}
            </span>
          </div>
          <div className="text-[13px] text-[#6B7684] dark:text-[#8B95A1] truncate mt-0.5">
            {item.subtitle}
          </div>
        </div>

        {/* 채널 이모티콘 */}
        <span
          className="text-[20px] leading-none group-hover:scale-115 transition-transform duration-150 select-none shrink-0"
          role="img"
          aria-label={item.title}
        >
          {channelEmoji}
        </span>

        {/* 클릭 수 (마이페이지 관리 목록에서만 표시, 0일 때도 항상 노출) */}
        {!readOnly && (
          <span
            className="inline-flex items-center gap-1 text-[12px] font-medium text-[#8B95A1] bg-[#F2F4F6] dark:bg-[#252830] px-2 py-0.5 rounded-full shrink-0 tabular-nums"
            aria-label={`클릭 수 ${item.clicks ?? 0}`}
          >
            <Eye className="w-3.5 h-3.5 text-[#8B95A1]" />
            <span>{(item.clicks ?? 0).toLocaleString()}</span>
          </span>
        )}
      </a>

      {/* 우측 수정 / 삭제 버튼 (읽기 전용 모드에서는 숨김) */}
      {readOnly ? (
        <ChevronRight className="w-4 h-4 text-[#B0B8C1] dark:text-[#6B7684] shrink-0" />
      ) : (
        <div className="flex items-center gap-1 shrink-0 pl-1 border-l border-[#F2F4F6] dark:border-[#252830]">
          <Button
            type="button"
            variant="tdsGhost"
            size="icon-sm"
            onClick={handleStartEdit}
            aria-label="링크 수정"
            title="링크 수정"
            className="text-[#6B7684] dark:text-[#8B95A1] hover:text-[#3182F6] dark:hover:text-[#60A5FA] hover:bg-[#E8F3FF] dark:hover:bg-[#3182F6]/15 transition-colors"
          >
            <Pencil className="w-4 h-4" />
          </Button>
          <Button
            type="button"
            variant="tdsGhost"
            size="icon-sm"
            onClick={handleDelete}
            aria-label="링크 삭제"
            title="링크 삭제"
            className="text-[#8B95A1] hover:text-[#F04452] dark:hover:text-[#F87171] hover:bg-[#FEECEE] dark:hover:bg-[#F04452]/15 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
