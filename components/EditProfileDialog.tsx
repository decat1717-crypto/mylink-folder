"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { updateProfile } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {
  checkDisplayNameDuplicate,
  updateUserProfileInFirestore,
} from "@/lib/firestore/links";
import { ProfileData } from "@/types/link";
import { profileFormSchema } from "@/lib/validations/profile";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface EditProfileDialogProps {
  isOpen: boolean;
  onClose: () => void;
  currentProfile: ProfileData;
  onSuccess?: (message: string) => void;
  /**
   * Called with the new profile data after validation and duplicate check.
   * Should perform the actual Firestore update.
   */
  onSubmit: (data: { displayName: string; tagline: string; bio: string }) => Promise<void>;
  /**
   * Checks whether a displayName is already taken by another user.
   */
  onCheckDuplicate: (displayName: string, uid?: string) => Promise<boolean>;
}

export function EditProfileDialog({
  isOpen,
  onClose,
  currentProfile,
  onSuccess,
}: EditProfileDialogProps) {
  const [displayName, setDisplayName] = useState(currentProfile.name || "");
  const [tagline, setTagline] = useState(currentProfile.tagline || "");
  const [bio, setBio] = useState(currentProfile.bio || "");

  // 유효성 및 상태 관리
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isCheckingDuplicate, setIsCheckingDuplicate] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [duplicateStatus, setDuplicateStatus] = useState<
    "idle" | "same" | "checking" | "available" | "duplicate"
  >("idle");

  // 모달이 열릴 때 초기값 동기화
  useEffect(() => {
    if (isOpen) {
      setDisplayName(currentProfile.name || "");
      setTagline(currentProfile.tagline || "");
      setBio(currentProfile.bio || "");
      setErrorMessage(null);
      setDuplicateStatus("idle");
      setIsCheckingDuplicate(false);
      setIsSubmitting(false);

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape" && !isSubmitting && !isCheckingDuplicate) {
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
  }, [isOpen, currentProfile, onClose, isSubmitting, isCheckingDuplicate]);

  if (!isOpen) return null;

  const initialDisplayName = (currentProfile.name || "").trim();
  const initialTagline = (currentProfile.tagline || "").trim();
  const initialBio = (currentProfile.bio || "").trim();

  // 닉네임 입력 핸들러
  const handleDisplayNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setDisplayName(val);
    setErrorMessage(null);

    const trimmed = val.trim();
    if (trimmed === initialDisplayName) {
      setDuplicateStatus("same");
    } else {
      setDuplicateStatus("idle");
    }
  };

  // '중복 확인' 버튼 클릭 핸들러 (수동 사전 확인)
  const handleCheckDuplicate = async () => {
    const trimmed = displayName.trim();
    setErrorMessage(null);

    // 1. Zod 기본 유효성 검사 (닉네임만 우선 검증)
    const result = profileFormSchema.shape.displayName.safeParse(trimmed);
    if (!result.success) {
      setErrorMessage(result.error.issues[0]?.message || "올바른 닉네임을 입력해 주세요.");
      setDuplicateStatus("idle");
      return;
    }

    // 2. 기존 자신의 닉네임과 동일한 경우 불필요한 Firestore 요청 방지
    if (trimmed === initialDisplayName) {
      setDuplicateStatus("same");
      return;
    }

    setIsCheckingDuplicate(true);
    setDuplicateStatus("checking");

    try {
      const isDuplicate = await checkDisplayNameDuplicate(
        trimmed,
        currentProfile.uid
      );

      if (isDuplicate) {
        setDuplicateStatus("duplicate");
        setErrorMessage("이미 다른 사용자가 사용 중인 닉네임입니다.");
      } else {
        setDuplicateStatus("available");
      }
    } catch (err) {
      console.error(err);
      setDuplicateStatus("idle");
      setErrorMessage("중복 확인 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
    } finally {
      setIsCheckingDuplicate(false);
    }
  };

  // 저장 제출 핸들러
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedDisplayName = displayName.trim();
    const trimmedTagline = tagline.trim();
    const trimmedBio = bio.trim();

    // 1. 전체 폼 유효성 검사
    const parseResult = profileFormSchema.safeParse({
      displayName: trimmedDisplayName,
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
      trimmedDisplayName === initialDisplayName &&
      trimmedTagline === initialTagline &&
      trimmedBio === initialBio;

    if (isUnchanged) {
      if (onSuccess) onSuccess("변경된 프로필 정보가 없어요.");
      onClose();
      return;
    }

    setIsSubmitting(true);

    try {
      // 3. displayName이 변경된 경우: Firestore 중복 확인 필수 수행
      const isDisplayNameChanged = trimmedDisplayName !== initialDisplayName;
      if (isDisplayNameChanged) {
        setIsCheckingDuplicate(true);
        const isDuplicate = await checkDisplayNameDuplicate(
          trimmedDisplayName,
          currentProfile.uid
        );
        setIsCheckingDuplicate(false);

        if (isDuplicate) {
          setDuplicateStatus("duplicate");
          setErrorMessage("이미 다른 사용자가 사용 중인 닉네임입니다. 다른 닉네임을 입력해 주세요.");
          setIsSubmitting(false);
          return; // 중복될 경우 저장을 막음
        }
      }

      if (!currentProfile.uid) {
        throw new Error("유저 정보를 찾을 수 없습니다.");
      }

      // 4. Firestore users/{userId} 문서 업데이트
      await updateUserProfileInFirestore(currentProfile.uid, {
        displayName: trimmedDisplayName,
        tagline: trimmedTagline,
        bio: trimmedBio,
      });

      // 5. Firebase Auth 사용자 객체 동기화
      if (auth.currentUser && auth.currentUser.displayName !== trimmedDisplayName) {
        try {
          await updateProfile(auth.currentUser, {
            displayName: trimmedDisplayName,
          });
        } catch (authErr) {
          console.warn("Firebase Auth displayName sync skipped:", authErr);
        }
      }

      if (onSuccess) {
        onSuccess("프로필이 성공적으로 수정되었어요!");
      }
      onClose();
    } catch (err: any) {
      console.error("프로필 수정 오류:", err);
      setErrorMessage(err.message || "프로필 저장 중 오류가 발생했습니다. 다시 시도해 주세요.");
    } finally {
      setIsSubmitting(false);
      setIsCheckingDuplicate(false);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && !isSubmitting && !isCheckingDuplicate) {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="relative w-full max-w-[440px] bg-white rounded-[24px] p-6 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 overflow-hidden">
        {/* 진행 중 상단 인디케이터 바 */}
        {(isSubmitting || isCheckingDuplicate) && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-[#E8F3FF] overflow-hidden">
            <div className="h-full bg-[#3182F6] animate-top-loader rounded-full" />
          </div>
        )}

        {/* 상단 헤더 */}
        <div className="flex items-center justify-between pb-2 border-b border-[#F2F4F6]">
          <div>
            <h2 id="edit-profile-title" className="text-[18px] font-bold text-[#191F28]">
              프로필 수정
            </h2>
            <p className="text-[13px] text-[#6B7684] mt-0.5">
              닉네임과 소개글을 설정할 수 있어요.
            </p>
          </div>
          <Button
            type="button"
            variant="tdsGhost"
            size="icon-sm"
            onClick={onClose}
            disabled={isSubmitting || isCheckingDuplicate}
            aria-label="닫기"
            className="-mr-1 text-[#8B95A1] hover:text-[#191F28] disabled:opacity-30 disabled:pointer-events-none"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* 폼 영역 */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 에러 메시지 알림 배너 */}
          {errorMessage && (
            <div className="p-3 rounded-[12px] bg-[#FEECEE] border border-[#FDD0D3] text-[#DE3442] text-[13px] font-medium flex items-start gap-2 animate-in fade-in duration-150">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#F04452]" />
              <div className="flex-1 leading-snug">{errorMessage}</div>
            </div>
          )}

          {/* 1. 닉네임 (displayName) 필드 + 중복 확인 */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="profile-display-name"
                className="text-[13px] font-semibold text-[#4E5968]"
              >
                닉네임 (displayName) <span className="text-[#F04452]">*</span>
              </label>
              <span className="text-[11px] text-[#8B95A1]">
                {displayName.trim().length}/20자
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Input
                id="profile-display-name"
                type="text"
                value={displayName}
                onChange={handleDisplayNameChange}
                placeholder="닉네임을 입력해 주세요 (2~20자)"
                maxLength={20}
                disabled={isSubmitting}
                className={`flex-1 ${
                  duplicateStatus === "duplicate" || (errorMessage && !isSubmitting)
                    ? "border-[#F04452] focus:border-[#F04452]"
                    : duplicateStatus === "available"
                    ? "border-[#3182F6] focus:border-[#3182F6]"
                    : ""
                }`}
                autoFocus
              />
              <Button
                type="button"
                variant="tdsLightBlue"
                size="m"
                onClick={handleCheckDuplicate}
                disabled={
                  isSubmitting ||
                  isCheckingDuplicate ||
                  displayName.trim().length < 2 ||
                  displayName.trim() === initialDisplayName
                }
                className="shrink-0 h-12 px-3.5 text-[14px]"
              >
                {isCheckingDuplicate ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "중복 확인"
                )}
              </Button>
            </div>

            {/* 중복 확인 결과 피드백 문구 */}
            {duplicateStatus === "available" && (
              <p className="text-[12px] text-[#00824B] font-medium flex items-center gap-1 mt-1 animate-in fade-in">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00824B]" />
                사용 가능한 멋진 닉네임이에요.
              </p>
            )}
            {duplicateStatus === "same" && (
              <p className="text-[12px] text-[#6B7684] font-medium flex items-center gap-1 mt-1 animate-in fade-in">
                현재 사용 중인 닉네임과 동일해요.
              </p>
            )}
            {duplicateStatus === "duplicate" && (
              <p className="text-[12px] text-[#F04452] font-medium flex items-center gap-1 mt-1 animate-in fade-in">
                <AlertCircle className="w-3.5 h-3.5 text-[#F04452]" />
                이미 다른 사용자가 사용 중인 닉네임입니다.
              </p>
            )}
          </div>

          {/* 2. 한 줄 소개 (tagline) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="profile-tagline"
                className="text-[13px] font-semibold text-[#4E5968]"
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
            />
          </div>

          {/* 3. 상세 소개 (bio) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="profile-bio"
                className="text-[13px] font-semibold text-[#4E5968]"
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
              className="w-full rounded-[12px] border border-[#E5E8EB] bg-[#F9FAFB] px-4 py-2.5 text-[14px] text-[#191F28] placeholder:text-[#8B95A1] focus:border-[#3182F6] focus:bg-white focus:outline-none transition-all resize-none disabled:opacity-50"
            />
          </div>

          {/* 하단 액션 버튼 */}
          <div className="pt-2 flex items-center gap-2">
            <Button
              type="button"
              variant="tdsSecondary"
              size="l"
              onClick={onClose}
              disabled={isSubmitting || isCheckingDuplicate}
              className="flex-1"
            >
              취소
            </Button>
            <Button
              type="submit"
              variant="tdsPrimary"
              size="l"
              disabled={isSubmitting || isCheckingDuplicate || displayName.trim().length < 2}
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
