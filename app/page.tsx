"use client";

import React, { useState } from "react";
import {
  Globe,
  Mail,
  FileText,
  Code2,
  Sparkles,
  Share2,
  Check,
  ExternalLink,
  Briefcase,
  MapPin,
  Sun,
  Moon,
  Palette,
  QrCode,
  X,
  Zap,
  BookOpen,
  Cpu,
  Server,
  Wrench,
  Heart,
} from "lucide-react";

type ThemeOption = "dark" | "light" | "cyber" | "sunset";

// 브랜드 로고 전용 커스텀 SVG 컴포넌트
function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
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
  const [activeTab, setActiveTab] = useState<"links" | "projects" | "skills">("links");
  const [theme, setTheme] = useState<ThemeOption>("dark");
  const [copied, setCopied] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // 테마별 배경 및 스타일 구성
  const themeStyles = {
    dark: {
      bg: "bg-slate-950 text-slate-100",
      ambientBg: "bg-gradient-to-tr from-indigo-900/40 via-purple-900/30 to-slate-950",
      card: "bg-slate-900/70 border-slate-800/80 backdrop-blur-xl shadow-2xl shadow-indigo-950/40",
      cardItem: "bg-slate-800/50 hover:bg-slate-800 border-slate-700/60 text-slate-200 hover:border-indigo-500/50",
      accentGlow: "from-indigo-500 to-purple-600",
      activeTab: "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30",
      inactiveTab: "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60",
      badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
      subtext: "text-slate-400",
      statBg: "bg-slate-800/40 border-slate-800",
    },
    light: {
      bg: "bg-slate-50 text-slate-900",
      ambientBg: "bg-gradient-to-tr from-blue-100/70 via-indigo-50/50 to-slate-50",
      card: "bg-white/80 border-slate-200/80 backdrop-blur-xl shadow-xl shadow-slate-200/60",
      cardItem: "bg-slate-100/80 hover:bg-white border-slate-200 text-slate-800 hover:border-indigo-400 shadow-sm",
      accentGlow: "from-blue-600 to-indigo-600",
      activeTab: "bg-indigo-600 text-white shadow-md shadow-indigo-500/20",
      inactiveTab: "text-slate-600 hover:text-slate-900 hover:bg-slate-100",
      badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
      subtext: "text-slate-600",
      statBg: "bg-slate-100/60 border-slate-200/60",
    },
    cyber: {
      bg: "bg-zinc-950 text-emerald-50",
      ambientBg: "bg-gradient-to-tr from-emerald-950/60 via-teal-950/40 to-zinc-950",
      card: "bg-zinc-900/80 border-emerald-900/40 backdrop-blur-xl shadow-2xl shadow-emerald-950/50",
      cardItem: "bg-zinc-900/60 hover:bg-zinc-800/80 border-emerald-800/40 text-emerald-100 hover:border-emerald-400",
      accentGlow: "from-emerald-400 to-teal-500",
      activeTab: "bg-emerald-500 text-zinc-950 font-bold shadow-lg shadow-emerald-500/30",
      inactiveTab: "text-emerald-400/70 hover:text-emerald-300 hover:bg-zinc-800/50",
      badge: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
      subtext: "text-zinc-400",
      statBg: "bg-zinc-900/50 border-emerald-900/30",
    },
    sunset: {
      bg: "bg-stone-950 text-amber-50",
      ambientBg: "bg-gradient-to-tr from-rose-950/50 via-orange-950/30 to-stone-950",
      card: "bg-stone-900/70 border-rose-900/30 backdrop-blur-xl shadow-2xl shadow-rose-950/30",
      cardItem: "bg-stone-800/50 hover:bg-stone-800 border-stone-700/60 text-stone-200 hover:border-rose-500/50",
      accentGlow: "from-amber-500 to-rose-600",
      activeTab: "bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-lg shadow-rose-500/30",
      inactiveTab: "text-stone-400 hover:text-stone-200 hover:bg-stone-800/60",
      badge: "bg-amber-500/10 text-amber-400 border-amber-500/30",
      subtext: "text-stone-400",
      statBg: "bg-stone-800/40 border-stone-800",
    },
  }[theme];

  const socialLinks = [
    {
      title: "GitHub Repository",
      description: "오픈소스 프로젝트 & 연구 소스코드",
      url: "https://github.com",
      icon: GithubIcon,
      badge: "1.2k Stars",
      color: "hover:text-purple-400",
    },
    {
      title: "LinkedIn",
      description: "커리어 경력 & 네트워킹",
      url: "https://linkedin.com",
      icon: LinkedinIcon,
      badge: "Connect",
      color: "hover:text-blue-400",
    },
    {
      title: "Tech Blog",
      description: "개발 트러블슈팅 & 기술 아티클 포스팅",
      url: "https://velog.io",
      icon: BookOpen,
      badge: "Weekly",
      color: "hover:text-emerald-400",
    },
    {
      title: "Portfolio Website",
      description: "인터랙티브 웹 포트폴리오 구경하기",
      url: "https://example.com",
      icon: Globe,
      badge: "v2.5",
      color: "hover:text-amber-400",
    },
    {
      title: "Email Contact",
      description: "프로젝트 의뢰 및 협업 문의",
      url: "mailto:dev.hong@example.com",
      icon: Mail,
      badge: "Fast Response",
      color: "hover:text-rose-400",
    },
    {
      title: "Resume (이력서)",
      description: "상세 경력 및 기술 이력서 PDF 다운로드",
      url: "#",
      icon: FileText,
      badge: "PDF",
      color: "hover:text-cyan-400",
    },
  ];

  const techCategories = [
    {
      name: "Frontend",
      icon: Cpu,
      skills: [
        { name: "React 18", level: "Expert" },
        { name: "Next.js 14", level: "Expert" },
        { name: "TypeScript", level: "Advanced" },
        { name: "Tailwind CSS", level: "Expert" },
        { name: "Framer Motion", level: "Intermediate" },
      ],
    },
    {
      name: "Backend & Database",
      icon: Server,
      skills: [
        { name: "Node.js / Express", level: "Advanced" },
        { name: "PostgreSQL", level: "Intermediate" },
        { name: "Prisma ORM", level: "Advanced" },
        { name: "GraphQL / REST API", level: "Advanced" },
        { name: "Redis", level: "Intermediate" },
      ],
    },
    {
      name: "DevOps & Tools",
      icon: Wrench,
      skills: [
        { name: "Git / GitHub Actions", level: "Advanced" },
        { name: "Docker", level: "Intermediate" },
        { name: "Vercel / AWS", level: "Advanced" },
        { name: "Figma", level: "Intermediate" },
      ],
    },
  ];

  const featuredProjects = [
    {
      title: "DevLink AI - 스마트 링크 허브",
      description: "AI 기반 태그 분류 및 방문자 분석을 제공하는 초고속 멀티링크 플랫폼",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
      github: "https://github.com",
      demo: "https://example.com",
      stars: 340,
    },
    {
      title: "CodeCraft - 실시간 코드 에디터",
      description: "웹 브라우저 상에서 작동하는 실시간 협업 코드 편집기 및 샌드박스",
      tags: ["React", "WebSockets", "Monaco Editor", "Node.js"],
      github: "https://github.com",
      demo: "https://example.com",
      stars: 520,
    },
    {
      title: "Aura UI - 모던 컴포넌트 라이브러리",
      description: "접근성과 다크모드를 완벽 지원하는 오픈소스 React UI 컴포넌트 키트",
      tags: ["React", "Tailwind CSS", "Storybook", "NPM"],
      github: "https://github.com",
      demo: "https://example.com",
      stars: 890,
    },
  ];

  return (
    <main className={`relative min-h-screen transition-colors duration-500 overflow-x-hidden ${themeStyles.bg}`}>
      {/* 배경 장식 원형 조명 이펙트 */}
      <div className={`fixed inset-0 ${themeStyles.ambientBg} pointer-events-none transition-all duration-700`} />
      <div className="fixed -top-40 -left-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-[128px] pointer-events-none animate-pulse-glow" />
      <div className="fixed -bottom-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px] pointer-events-none animate-pulse-glow" />

      {/* 메인 컨테이너 */}
      <div className="relative z-10 max-w-xl mx-auto px-4 py-10 md:py-16">
        
        {/* 상단 툴바 (테마 변경 및 공유) */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-1.5 p-1 rounded-full bg-slate-900/30 border border-white/10 backdrop-blur-md">
            {(["dark", "light", "cyber", "sunset"] as ThemeOption[]).map((t) => (
              <button
                key={t}
                onClick={() => setTheme(t)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${
                  theme === t
                    ? "bg-white/20 text-white shadow-sm"
                    : "text-slate-400 hover:text-white hover:bg-white/10"
                }`}
                title={`${t} 테마로 변경`}
              >
                {t === "dark" && <Moon className="w-3.5 h-3.5 inline mr-1" />}
                {t === "light" && <Sun className="w-3.5 h-3.5 inline mr-1" />}
                {t === "cyber" && <Zap className="w-3.5 h-3.5 inline mr-1" />}
                {t === "sunset" && <Palette className="w-3.5 h-3.5 inline mr-1" />}
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowQrModal(true)}
              className="p-2.5 rounded-full bg-slate-900/30 hover:bg-white/10 border border-white/10 backdrop-blur-md transition-all text-slate-300 hover:text-white"
              title="QR 코드 보기"
            >
              <QrCode className="w-4 h-4" />
            </button>
            <button
              onClick={handleCopyLink}
              className="p-2.5 rounded-full bg-slate-900/30 hover:bg-white/10 border border-white/10 backdrop-blur-md transition-all text-slate-300 hover:text-white flex items-center gap-1.5"
              title="프로필 링크 복사"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs text-emerald-400 font-medium px-1">복사됨!</span>
                </>
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* 프로필 카드 상단 */}
        <div className={`rounded-3xl p-6 sm:p-8 ${themeStyles.card} transition-all duration-300 mb-6`}>
          <div className="flex flex-col items-center text-center">
            
            {/* 프로필 아바타 영역 */}
            <div className="relative mb-5 group">
              <div className={`absolute -inset-1 rounded-full bg-gradient-to-r ${themeStyles.accentGlow} blur-md opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse-glow`} />
              <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-1 flex items-center justify-center shadow-inner">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center text-white text-4xl font-extrabold tracking-wider border-2 border-white/20">
                  홍
                </div>
              </div>
              {/* 온라인 상태 펄스 배지 */}
              <span className="absolute bottom-1 right-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-slate-900"></span>
              </span>
            </div>

            {/* 이름 & Verified 배지 */}
            <div className="flex items-center justify-center gap-2 mb-1">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                홍길동
              </h1>
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-blue-500 text-white text-xs" title="인증된 프로필">
                ✓
              </span>
            </div>

            {/* 직함 및 상태 */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-1 mb-4">
              <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${themeStyles.badge}`}>
                🟢 Available for Work
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-1">
                <Briefcase className="w-3 h-3 inline text-indigo-400" /> Lead Frontend Dev
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm flex items-center gap-1">
                <MapPin className="w-3 h-3 inline text-rose-400" /> Seoul, Korea
              </span>
            </div>

            {/* 자기소개 */}
            <p className={`text-sm sm:text-base max-w-md leading-relaxed ${themeStyles.subtext}`}>
              사용자 경험과 깔끔한 코드 구조를 아우르는 프론트엔드 개발자입니다. modern web 기술로 차별화된 가치를 만듭니다.
            </p>

            {/* 통계 요약 바 */}
            <div className="grid grid-cols-3 gap-3 w-full mt-6 pt-6 border-t border-white/10">
              <div className={`p-3 rounded-2xl border ${themeStyles.statBg} text-center`}>
                <div className="text-lg font-bold text-indigo-400">4+ 년</div>
                <div className="text-[11px] opacity-75">개발 경력</div>
              </div>
              <div className={`p-3 rounded-2xl border ${themeStyles.statBg} text-center`}>
                <div className="text-lg font-bold text-purple-400">24+ 개</div>
                <div className="text-[11px] opacity-75">완성 프로젝트</div>
              </div>
              <div className={`p-3 rounded-2xl border ${themeStyles.statBg} text-center`}>
                <div className="text-lg font-bold text-emerald-400">1.7k+</div>
                <div className="text-[11px] opacity-75">GitHub 커밋</div>
              </div>
            </div>

          </div>
        </div>

        {/* 탭 네비게이션 */}
        <div className="flex p-1.5 rounded-2xl bg-slate-900/40 border border-white/10 backdrop-blur-md mb-6">
          <button
            onClick={() => setActiveTab("links")}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === "links" ? themeStyles.activeTab : themeStyles.inactiveTab
            }`}
          >
            <Sparkles className="w-4 h-4" /> 소셜 & 링크
          </button>
          <button
            onClick={() => setActiveTab("skills")}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === "skills" ? themeStyles.activeTab : themeStyles.inactiveTab
            }`}
          >
            <Code2 className="w-4 h-4" /> 기술 스택
          </button>
          <button
            onClick={() => setActiveTab("projects")}
            className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
              activeTab === "projects" ? themeStyles.activeTab : themeStyles.inactiveTab
            }`}
          >
            <Zap className="w-4 h-4" /> 주요 프로젝트
          </button>
        </div>

        {/* 탭 콘텐츠 영역 */}
        
        {/* 1. 링크 탭 */}
        {activeTab === "links" && (
          <div className="space-y-3.5">
            {socialLinks.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={index}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 transform hover:-translate-y-0.5 ${themeStyles.cardItem}`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2.5 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-semibold flex items-center gap-2">
                        {item.title}
                        <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className={`text-xs ${themeStyles.subtext} mt-0.5`}>
                        {item.description}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 group-hover:border-white/30 transition-all">
                    {item.badge}
                  </span>
                </a>
              );
            })}
          </div>
        )}

        {/* 2. 기술 스택 탭 */}
        {activeTab === "skills" && (
          <div className="space-y-4">
            {techCategories.map((cat, idx) => {
              const CatIcon = cat.icon;
              return (
                <div key={idx} className={`p-5 rounded-2xl border ${themeStyles.card}`}>
                  <div className="flex items-center gap-2 mb-3 text-indigo-400 font-bold text-sm">
                    <CatIcon className="w-4 h-4" />
                    <span>{cat.name}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium hover:border-indigo-400/50 transition-all"
                      >
                        <span>{skill.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* 3. 주요 프로젝트 탭 */}
        {activeTab === "projects" && (
          <div className="space-y-4">
            {featuredProjects.map((project, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-2xl border ${themeStyles.card} hover:border-indigo-500/40 transition-all group`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-bold text-base group-hover:text-indigo-400 transition-colors">
                    {project.title}
                  </h3>
                  <span className="text-xs font-semibold px-2 py-1 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
                    ★ {project.stars}
                  </span>
                </div>
                <p className={`text-xs sm:text-sm ${themeStyles.subtext} mb-4 leading-relaxed`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-3 border-t border-white/10">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    라이브 데모 <ExternalLink className="w-3 h-3" />
                  </a>
                  <span className="text-slate-600">|</span>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    소스 코드 <GithubIcon className="w-3 h-3 inline" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 하단 푸터 */}
        <footer className="mt-12 text-center text-xs opacity-60 flex flex-col items-center gap-2">
          <div className="flex items-center gap-1">
            Made with <Heart className="w-3 h-3 text-rose-500 inline fill-rose-500" /> by 홍길동
          </div>
          <div>© {new Date().getFullYear()} All rights reserved. Powered by Next.js & Tailwind CSS</div>
        </footer>

      </div>

      {/* QR 코드 모달 */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-sm rounded-3xl p-6 bg-slate-900 border border-slate-800 text-slate-100 shadow-2xl flex flex-col items-center text-center">
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 mb-3 mt-2">
              <QrCode className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold">프로필 QR 코드</h3>
            <p className="text-xs text-slate-400 mt-1 mb-5">
              스마트폰 카메라인식으로 프로필 페이지에 바로 접속하세요.
            </p>

            {/* QR 이미지 플레이스홀더 / SVG */}
            <div className="w-48 h-48 bg-white p-3 rounded-2xl flex items-center justify-center shadow-lg">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.href : "https://example.com"
                )}`}
                alt="Profile QR Code"
                className="w-full h-full object-contain"
              />
            </div>

            <button
              onClick={() => setShowQrModal(false)}
              className="w-full mt-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-md shadow-indigo-600/30"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
