"use client";

import React, { useState, useEffect } from "react";
import { X, AlertCircle, Loader2 } from "lucide-react";
import { updateUserProfileInFirestore } from "@/lib/firestore/links";
import { ProfileData } from "@/types/link";
import { profileFormSchema } from "@/lib/validations/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface EditProfileDialogProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: ProfileData;
  onSuccess?: (message: string) => void;
}

export function EditProfileDialog({
  isOpen,
  onClose,
  currentProfile,
  onSuccess,
}: EditProfileDialogProps) {
  const [tagline, setTagline] = useState(currentProfile.tagline || "");
  const [bio, setBio] = useState(currentProfile.bio || "");

  // 유효성 및 상태 관리
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 모달이 열릴 때 초기값 동기화
  useEffect(() => {
    if (isOpen) {
      setTagline(currentProfile.tagline || "");
      setBio(currentProfile.bio || "");
      setErrorMessage(null);
      setIsSubmitting(false);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && !isSubmitting) {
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
  }, [isOpen, currentProfile, onClose, isSubmitting]);

  if (!isOpen) return null;

  const initialTagline = (currentProfile.tagline || "").trim();
  const initialBio = (currentProfile.bio || "").trim();

  // 저장 제출 핸들러
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedTagline = tagline.trim();
    const trimmedBio = bio.trim();

    // 1. 전체 폼 유효성 검사
    const parseResult = profileFormSchema.safeParse({
      tagline: trimmedTagline,
      bio: trimmedBio,
    });

    if (!parseResult.success) {
      const firstIssue = parseResult.error.issues[0];
      setErrorMessage(firstIssue?.message || "입력한 정보를 다시 확인해 주세요.");
      return;
    }

    // 2. 기존 프로필 정보와 변경된 사항이 전혀 없는지 확인
    // (불필요한 파이어베이스 업데이트 요청 방지)
    const isUnchanged =
      trimmedTagline === initialTagline &&
      trimmedBio === initialBio;

    if (isUnchanged) {
      if (onSuccess) onSuccess("변경된 프로필 정보가 없어요.");
      onClose();
      return;
    }

    setIsSubmitting(true);

    try {
      if (!currentProfile.uid) {
        throw new Error("유저 정보를 찾을 수 없습니다.");
      }

      // 3. Firestore users/{userId} 문서 업데이트
      await updateUserProfileInFirestore(currentProfile.uid, {
        tagline: trimmedTagline,
        bio: trimmedBio,
      });

      if (onSuccess) {
        onSuccess("프로필이 성공적으로 수정되었어요!");
      }
      onClose();
    } catch (err: any) {
      console.error("프로필 수정 오류:", err);
      setErrorMessage(err.message || "프로필 저장 중 오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && !isSubmitting) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 dark:bg-black/70 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-[440px] bg-white dark:bg-[#1B1D22] border border-transparent dark:border-[#2C3039] rounded-[24px] p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 overflow-hidden">
        {/* 진행 중 상단 인디케이터 바 */}
        {isSubmitting && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#E8F3FF] dark:bg-[#3182F6]/20 overflow-hidden">
            <div className="h-full bg-[#3182F6] animate-top-loader rounded-full" />
          </div>
        )}

        {/* 상단 헤더 */}
        <div className="flex items-center justify-between pb-2 border-b border-[#F2F4F6] dark:border-[#252830]">
          <div>
            <h2 id="edit-profile-title" className="text-[18px] font-bold text-[#191F28] dark:text-[#F2F4F6]">
              프로필 수정
            </h2>
            <p className="text-[13px] text-[#6B7684] dark:text-[#8B95A1] mt-0.5">
              한 줄 소개와 상세 소개를 설정할 수 있어요.
            </p>
          </div>
          <Button
            type="button"
            variant="tdsGhost"
            size="icon-sm"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="닫기"
            className="-mr-1 text-[#8B95A1] hover:text-[#191F28] dark:hover:text-[#F2F4F6] disabled:opacity-30 disabled:pointer-events-none"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* 폼 영역 */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 에러 메시지 알림 배너 */}
          {errorMessage && (
            <div className="p-3 rounded-[12px] bg-[#FEECEE] dark:bg-[#F04452]/15 border border-[#FDD0D3] dark:border-[#F04452]/30 text-[#DE3442] dark:text-[#F87171] text-[13px] font-medium flex items-start gap-2 animate-in fade-in duration-150">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#F04452]" />
              <div className="flex-1 leading-snug">{errorMessage}</div>
            </div>
          )}

          {/* 1. 한 줄 소개 (tagline) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="profile-tagline"
                className="text-[13px] font-semibold text-[#4E5968] dark:text-[#D1D6DB]"
              >
                한 줄 소개
              </label>
              <span className="text-[11px] text-[#8B95A1]">
                {tagline.trim().length}/60자
              </span>
            </div>
            <Input
              id="profile-tagline"
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="자신을 나타내는 짧은 소개 (선택)"
              maxLength={60}
              disabled={isSubmitting}
              autoFocus
            />
          </div>

          {/* 2. 상세 소개 (bio) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="profile-bio"
                className="text-[13px] font-semibold text-[#4E5968] dark:text-[#D1D6DB]"
              >
                상세 소개 (bio)
              </label>
              <span className="text-[11px] text-[#8B95A1]">
                {bio.trim().length}/200자
              </span>
            </div>
            <textarea
              id="profile-bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="활동 채널이나 소개글을 자유롭게 작성해 보세요 (선택)"
              maxLength={200}
              rows={3}
              disabled={isSubmitting}
              className="w-full rounded-[12px] border border-[#E5E8EB] dark:border-[#2C3039] bg-[#F9FAFB] dark:bg-[#101012] px-4 py-2.5 text-[14px] text-[#191F28] dark:text-[#F2F4F6] placeholder:text-[#8B95A1] dark:placeholder:text-[#6B7684] focus:border-[#3182F6] focus:bg-white dark:focus:bg-[#1B1D22] focus:outline-none transition-all resize-none disabled:opacity-50"
            />
          </div>

          {/* 하단 액션 버튼 */}
          <div className="pt-2 flex items-center gap-2">
            <Button
              type="button"
              variant="tdsSecondary"
              size="l"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1"
            >
              취소
            </Button>
            <Button
              type="submit"
              variant="tdsPrimary"
              size="l"
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-1.5" />
                  저장 중...
                </>
              ) : (
                "저장하기"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
