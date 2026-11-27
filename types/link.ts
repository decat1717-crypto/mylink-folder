export interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  category?: string;
  icon?: string;
  emoji?: string;
  isPinned?: boolean;
  isActive?: boolean;
  clicks?: number;
  createdAt?: string;
}

export interface ProfileData {
  handle: string;
  name: string;
  tagline: string;
  bio: string;
  badgeText: string;
  location: string;
  avatarUrl?: string;
  email?: string;
  uid?: string;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  handle: string;
  tagline?: string;
  bio?: string;
  badgeText?: string;
  location?: string;
  createdAt?: string;
  updatedAt?: any;
}

export const CATEGORY_MAP: Record<string, string> = {
  all: "전체",
  social: "SNS",
  portfolio: "포트폴리오",
  blog: "블로그",
  dev: "개발",
  newsletter: "뉴스레터",
  community: "커뮤니티",
  contact: "문의/협업",
};

// 채널별 기본 매칭 이모티콘
export function getChannelEmoji(item: {
  emoji?: string;
  title?: string;
  category?: string;
  url?: string;
}): string {
  if (item.emoji) return item.emoji;

  const text = `${item.title || ""} ${item.category || ""} ${item.url || ""}`.toLowerCase();
  if (text.includes("youtube") || text.includes("유튜브")) return "🎬";
  if (text.includes("instagram") || text.includes("인스타")) return "📸";
  if (text.includes("notion") || text.includes("포트폴리오")) return "📁";
  if (text.includes("brunch") || text.includes("브런치") || text.includes("blog")) return "✍️";
  if (text.includes("github") || text.includes("깃허브") || text.includes("dev")) return "💻";
  if (text.includes("newsletter") || text.includes("뉴스레터")) return "💌";
  if (text.includes("kakao") || text.includes("오픈채팅") || text.includes("community")) return "💬";
  if (text.includes("coffee") || text.includes("커피챗") || text.includes("cal.com")) return "☕";
  return "🔗";
}
