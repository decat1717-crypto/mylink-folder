"use client";

import React, { useState } from "react";
import {
  Share2,
  QrCode,
  Check,
  ChevronRight,
  ExternalLink,
  Mail,
  FileText,
  Globe,
  BookOpen,
  Cpu,
  Server,
  Wrench,
  X,
  Sparkles,
} from "lucide-react";

// 브랜드 로고 전용 커스텀 SVG
function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"links" | "skills" | "projects">("links");
  const [copied, setCopied] = useState(false);
  const [showQrDialog, setShowQrDialog] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const socialLinks = [
    {
      title: "GitHub 저장소",
      subtitle: "오픈소스 기여 및 프로젝트 소스코드예요",
      url: "https://github.com",
      icon: GithubIcon,
      actionText: "코드 보기",
    },
    {
      title: "LinkedIn 프로필",
      subtitle: "상세 이력과 업무 경험을 확인할 수 있어요",
      url: "https://linkedin.com",
      icon: LinkedinIcon,
      actionText: "연결하기",
    },
    {
      title: "기술 블로그",
      subtitle: "개발 문제 해결 과정과 회고를 기록해요",
      url: "https://velog.io",
      icon: BookOpen,
      actionText: "글 읽기",
    },
    {
      title: "웹 포트폴리오",
      subtitle: "인터랙티브 웹 작업물을 모아두었어요",
      url: "https://example.com",
      icon: Globe,
      actionText: "둘러보기",
    },
    {
      title: "이메일 문의",
      subtitle: "프로젝트 협업이나 커피챗 제안을 받아요",
      url: "mailto:dev.hong@example.com",
      icon: Mail,
      actionText: "보내기",
    },
    {
      title: "상세 이력서 다운로드",
      subtitle: "최신 업데이트된 PDF 이력서예요",
      url: "#",
      icon: FileText,
      actionText: "받기",
    },
  ];

  const techCategories = [
    {
      name: "프론트엔드",
      icon: Cpu,
      skills: [
        { name: "React", level: "능숙해요" },
        { name: "Next.js 14", level: "능숙해요" },
        { name: "TypeScript", level: "자주 써요" },
        { name: "Tailwind CSS", level: "능숙해요" },
        { name: "Framer Motion", level: "써봤어요" },
      ],
    },
    {
      name: "백엔드 & 데이터베이스",
      icon: Server,
      skills: [
        { name: "Node.js", level: "자주 써요" },
        { name: "Prisma ORM", level: "자주 써요" },
        { name: "PostgreSQL", level: "써봤어요" },
        { name: "REST API", level: "능숙해요" },
      ],
    },
    {
      name: "도구 & 인프라",
      icon: Wrench,
      skills: [
        { name: "Git & GitHub", level: "능숙해요" },
        { name: "Vercel", level: "능숙해요" },
        { name: "Docker", level: "써봤어요" },
        { name: "Figma", level: "자주 써요" },
      ],
    },
  ];

  const featuredProjects = [
    {
      title: "DevLink - 스마트 링크 서비스",
      subtitle: "링크를 모으고 사용자 반응을 실시간으로 분석할 수 있어요.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS"],
      github: "https://github.com",
      demo: "https://example.com",
      stars: 340,
    },
    {
      title: "CodeCraft - 웹 실시간 에디터",
      subtitle: "브라우저에서 바로 실행하고 동료와 동시에 코드를 편집해요.",
      tags: ["React", "WebSockets", "Monaco Editor"],
      github: "https://github.com",
      demo: "https://example.com",
      stars: 520,
    },
    {
      title: "TDS UI Kit - 리액트 컴포넌트",
      subtitle: "웹 접근성과 깔끔한 사용성을 고려해 만든 오픈소스 컴포넌트예요.",
      tags: ["React", "Tailwind CSS", "Storybook"],
      github: "https://github.com",
      demo: "https://example.com",
      stars: 890,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-[#191F28] font-pretendard pb-28">
      {/* 1. 상단 TopApp Bar (56px) */}
      <header className="sticky top-0 z-30 bg-[#F9FAFB]/90 backdrop-blur-md border-b border-[#E5E8EB]">
        <div className="max-w-[520px] mx-auto h-14 px-5 flex items-center justify-between">
          <span className="text-[17px] font-bold text-[#191F28] tracking-tight">
            홍길동
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setShowQrDialog(true)}
              className="w-10 h-10 flex items-center justify-center rounded-full text-[#4E5968] hover:bg-[#F2F4F6] active:bg-[#E5E8EB] transition-colors"
              aria-label="QR 코드 보기"
            >
              <QrCode className="w-5 h-5" />
            </button>
            <button
              onClick={handleCopyLink}
              className="w-10 h-10 flex items-center justify-center rounded-full text-[#4E5968] hover:bg-[#F2F4F6] active:bg-[#E5E8EB] transition-colors"
              aria-label="링크 공유하기"
            >
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 컨테이너 (단일 컬럼, 모바일 퍼스트 520px max) */}
      <main className="max-w-[520px] mx-auto px-5 pt-6 space-y-6">
        
        {/* 2. 프로필 히어로 카드 */}
        <section className="bg-white rounded-[24px] border border-[#E5E8EB] p-6 shadow-sm">
          <div className="flex items-start gap-4">
            {/* 아바타 (60px rounded-full) */}
            <div className="w-[60px] h-[60px] rounded-full bg-[#E8F3FF] border border-[#D1E6FF] flex items-center justify-center text-[#3182F6] text-xl font-bold shrink-0">
              홍
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-[22px] font-bold text-[#191F28] tracking-tight">
                  홍길동
                </h1>
                <span className="inline-flex items-center px-2 py-0.5 rounded-[6px] text-[12px] font-semibold bg-[#E8F3FF] text-[#3182F6]">
                  엔지니어
                </span>
              </div>
              <p className="mt-1 text-[15px] text-[#4E5968] leading-relaxed">
                복잡한 문제를 직관적인 화면으로 해결하는 프론트엔드 개발자예요.
              </p>
            </div>
          </div>

          {/* 구직/상태 뱃지 */}
          <div className="mt-5 p-3.5 bg-[#F9FAFB] rounded-[16px] border border-[#E5E8EB] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#1a7f4b]" />
              <span className="text-[13px] font-semibold text-[#191F28]">
                새로운 팀을 찾고 있어요
              </span>
            </div>
            <span className="text-[12px] text-[#6B7684]">서울 · 원격근무</span>
          </div>

          {/* 핵심 요약 지표 (Tabular Numbers) */}
          <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-[#F2F4F6]">
            <div className="text-center py-2">
              <div className="text-[18px] font-bold text-[#191F28] tabular-nums">
                4년
              </div>
              <div className="text-[12px] text-[#8B95A1] mt-0.5">개발 경력</div>
            </div>
            <div className="text-center py-2 border-x border-[#F2F4F6]">
              <div className="text-[18px] font-bold text-[#191F28] tabular-nums">
                24개
              </div>
              <div className="text-[12px] text-[#8B95A1] mt-0.5">완료 프로젝트</div>
            </div>
            <div className="text-center py-2">
              <div className="text-[18px] font-bold text-[#3182F6] tabular-nums">
                1,700회+
              </div>
              <div className="text-[12px] text-[#8B95A1] mt-0.5">코드 기여</div>
            </div>
          </div>
        </section>

        {/* 3. TDS 탭바 (인라인 언더라인 탭) */}
        <div className="border-b border-[#E5E8EB] flex gap-6 px-1">
          <button
            onClick={() => setActiveTab("links")}
            className={`pb-3 text-[16px] font-medium transition-colors ${
              activeTab === "links"
                ? "text-[#191F28] font-bold tds-tab-active"
                : "text-[#8B95A1] hover:text-[#4E5968]"
            }`}
          >
            링크 모음
          </button>
          <button
            onClick={() => setActiveTab("skills")}
            className={`pb-3 text-[16px] font-medium transition-colors ${
              activeTab === "skills"
                ? "text-[#191F28] font-bold tds-tab-active"
                : "text-[#8B95A1] hover:text-[#4E5968]"
            }`}
          >
            기술 스택
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className={`pb-3 text-[16px] font-medium transition-colors ${
              activeTab === "projects"
                ? "text-[#191F28] font-bold tds-tab-active"
                : "text-[#8B95A1] hover:text-[#4E5968]"
            }`}
          >
            대표 프로젝트
          </button>
        </div>

        {/* 4. 탭 콘텐츠 영역 */}

        {/* 4-1. 링크 모음 (토스 ListRow 패턴) */}
        {activeTab === "links" && (
          <div className="bg-white rounded-[24px] border border-[#E5E8EB] divide-y divide-[#F2F4F6] overflow-hidden shadow-sm">
            {socialLinks.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 hover:bg-[#F9FAFB] active:bg-[#F2F4F6] transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-[14px] bg-[#F2F4F6] flex items-center justify-center text-[#4E5968] group-hover:text-[#3182F6] group-hover:bg-[#E8F3FF] transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[15px] font-semibold text-[#191F28] truncate">
                        {item.title}
                      </div>
                      <div className="text-[13px] text-[#6B7684] truncate mt-0.5">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-[#8B95A1] group-hover:text-[#3182F6] transition-colors shrink-0 pl-2">
                    <span className="text-[13px] font-medium hidden sm:inline">
                      {item.actionText}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </a>
              );
            })}
          </div>
        )}

        {/* 4-2. 기술 스택 (정갈한 카드 및 칩) */}
        {activeTab === "skills" && (
          <div className="space-y-4">
            {techCategories.map((category, idx) => {
              const CatIcon = category.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-[24px] border border-[#E5E8EB] p-5 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-3 text-[16px] font-bold text-[#191F28]">
                    <CatIcon className="w-5 h-5 text-[#3182F6]" />
                    <span>{category.name}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {category.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="h-[34px] px-3.5 rounded-full bg-[#F2F4F6] hover:bg-[#E5E8EB] text-[#333D4B] text-[13px] font-medium flex items-center gap-1.5 transition-colors"
                      >
                        <span>{skill.name}</span>
                        <span className="text-[11px] text-[#8B95A1]">
                          · {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 4-3. 대표 프로젝트 */}
        {activeTab === "projects" && (
          <div className="space-y-4">
            {featuredProjects.map((project, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[24px] border border-[#E5E8EB] p-5 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[17px] font-bold text-[#191F28]">
                    {project.title}
                  </h3>
                  <span className="text-[12px] font-semibold text-[#4E5968] bg-[#F2F4F6] px-2 py-0.5 rounded-[6px] tabular-nums shrink-0">
                    ★ {project.stars}
                  </span>
                </div>

                <p className="text-[14px] text-[#4E5968] leading-relaxed">
                  {project.subtitle}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-[6px] bg-[#F2F4F6] text-[#4E5968] text-[12px] font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-[#F2F4F6]">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-10 rounded-[12px] bg-[#F2F4F6] hover:bg-[#E5E8EB] active:bg-[#D1D6DB] text-[#191F28] text-[14px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    체험해보기 <ExternalLink className="w-3.5 h-3.5 text-[#6B7684]" />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-10 rounded-[12px] bg-[#F2F4F6] hover:bg-[#E5E8EB] active:bg-[#D1D6DB] text-[#191F28] text-[14px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    코드 보기 <GithubIcon className="w-3.5 h-3.5 text-[#6B7684]" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 푸터 안내 */}
        <footer className="text-center py-6 text-[13px] text-[#8B95A1] space-y-1">
          <p>토스 디자인 시스템(TDS) 가이드라인을 바탕으로 제작되었어요.</p>
          <p>© {new Date().getFullYear()} 홍길동. 모든 권리 보유.</p>
        </footer>

      </main>

      {/* 5. 토스 하단 고정 CTA (BottomCTA, 56px, 보호 그라디언트 포함) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
        {/* 상단 24px 투명 보호 그라디언트 */}
        <div className="h-8 bg-gradient-to-t from-[#F9FAFB] to-transparent" />
        
        <div className="bg-[#F9FAFB] px-5 pb-5 pt-1 pointer-events-auto">
          <div className="max-w-[520px] mx-auto">
            <a
              href="mailto:dev.hong@example.com"
              className="w-full h-14 rounded-[16px] bg-[#3182F6] hover:bg-[#1b64da] active:bg-[#1252b8] text-white text-[17px] font-bold flex items-center justify-center transition-colors shadow-sm"
            >
              이메일로 대화 나눠보기
            </a>
          </div>
        </div>
      </div>

      {/* 6. 토스 토스트 알림 (Toast) */}
      {copied && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#191F28] text-white rounded-[14px] shadow-lg animate-fadeIn text-[14px] font-medium">
          <div className="w-5 h-5 rounded-full bg-[#1a7f4b] flex items-center justify-center text-white shrink-0">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <span>링크가 클립보드에 복사되었어요</span>
        </div>
      )}

      {/* 7. 토스 다이얼로그 (QR 코드 팝업) */}
      {showQrDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-[360px] bg-white rounded-[24px] p-6 shadow-2xl text-center space-y-4">
            <button
              onClick={() => setShowQrDialog(false)}
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full text-[#8B95A1] hover:bg-[#F2F4F6] transition-colors"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="pt-2">
              <h2 className="text-[19px] font-bold text-[#191F28]">
                프로필 QR 코드
              </h2>
              <p className="text-[14px] text-[#6B7684] mt-1">
                카메라로 스캔하면 바로 프로필을 열 수 있어요.
              </p>
            </div>

            <div className="p-4 bg-[#F9FAFB] rounded-[20px] border border-[#E5E8EB] inline-block">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.href : "https://example.com"
                )}`}
                alt="프로필 QR 코드"
                className="w-40 h-40 object-contain mx-auto"
              />
            </div>

            <button
              onClick={() => setShowQrDialog(false)}
              className="w-full h-12 rounded-[14px] bg-[#F2F4F6] hover:bg-[#E5E8EB] active:bg-[#D1D6DB] text-[#191F28] text-[15px] font-semibold transition-colors"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
