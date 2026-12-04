import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center font-pretendard bg-[#F9FAFB] dark:bg-[#101012]">
      <h2 className="text-[20px] font-bold text-[#191F28] dark:text-[#F2F4F6] mb-2">
        페이지를 찾을 수 없어요
      </h2>
      <p className="text-[14px] text-[#6B7684] dark:text-[#8B95A1] mb-6">
        요청하신 페이지가 존재하지 않거나 이동되었습니다.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center h-12 px-6 rounded-[14px] bg-[#3182F6] text-white font-bold hover:bg-[#1b64da] transition-all"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}
