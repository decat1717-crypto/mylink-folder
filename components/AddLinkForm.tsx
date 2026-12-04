"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { linkFormSchema, normalizeUrl, type LinkFormValues } from "@/lib/validations/link";

interface AddLinkFormProps {
  onSubmit: (values: LinkFormValues) => void;
  onCancel?: () => void;
  isSubmitting?: boolean;
}

export function AddLinkForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: AddLinkFormProps) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [errors, setErrors] = useState<{ title?: string; url?: string }>({});
  const [touched, setTouched] = useState<{ title?: boolean; url?: boolean }>({});

  // 개별 필드 유효성 검사 함수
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
    if (touched.title || errors.title) {
      validateField("title", val);
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setUrl(val);
    if (touched.url || errors.url) {
      validateField("url", val);
    }
  };

  const handleBlur = (field: "title" | "url") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, field === "title" ? title : url);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ title: true, url: true });

    // Zod 스키마 전체 검증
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
      return;
    }

    // 검증 성공: 정규화된 값(normalizeUrl 적용 완료)을 부모 컴포넌트에 전달
    onSubmit(result.data);

    // 폼 초기화
    setTitle("");
    setUrl("");
    setErrors({});
    setTouched({});
  };

  const isTitleError = touched.title && !!errors.title;
  const isUrlError = touched.url && !!errors.url;
  const isTitleSuccess = touched.title && !errors.title && title.trim().length > 0;
  const isUrlSuccess = touched.url && !errors.url && url.trim().length > 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* 1. 링크 제목 입력칸 */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="link-title"
            className="block text-[14px] font-semibold text-[#333D4B] dark:text-[#D1D6DB]"
          >
            링크 제목 <span className="text-[#3182F6]">*</span>
          </label>
          <span className="text-[11px] text-[#8B95A1]">{title.length}/40자</span>
        </div>
        <div className="relative">
          <Input
            id="link-title"
            type="text"
            maxLength={40}
            placeholder="예: 내 유튜브 채널, 포트폴리오"
            value={title}
            onChange={handleTitleChange}
            onBlur={() => handleBlur("title")}
            disabled={isSubmitting}
            className={
              isTitleError
                ? "border-[#F04452] bg-[#FFF5F5] dark:bg-[#F04452]/10 focus:border-[#F04452]"
                : isTitleSuccess
                ? "border-[#3182F6] pr-10"
                : ""
            }
            autoFocus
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

      {/* 2. 링크 주소 입력칸 */}
      <div className="space-y-1.5">
        <label
          htmlFor="link-url"
          className="block text-[14px] font-semibold text-[#333D4B] dark:text-[#D1D6DB]"
        >
          링크 주소 <span className="text-[#3182F6]">*</span>
        </label>
        <div className="relative">
          <Input
            id="link-url"
            type="text"
            placeholder="예: https://youtube.com/@creative_daeun"
            value={url}
            onChange={handleUrlChange}
            onBlur={() => handleBlur("url")}
            disabled={isSubmitting}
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

      {/* 3. 버튼 영역 ("추가하기" 버튼) */}
      <div className="pt-2 flex gap-2">
        {onCancel && (
          <Button
            type="button"
            variant="tdsSecondary"
            size="l"
            onClick={onCancel}
            disabled={isSubmitting}
            className="flex-1"
          >
            취소
          </Button>
        )}
        <Button
          type="submit"
          variant="tdsPrimary"
          size="l"
          disabled={isSubmitting}
          className="flex-1"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-1.5 font-bold">
              <Loader2 className="w-4 h-4 animate-spin text-white" />
              추가하는 중...
            </span>
          ) : (
            "추가하기"
          )}
        </Button>
      </div>
    </form>
  );
}
export type { LinkFormValues };
