export interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  category?: string;
  icon?: string;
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
