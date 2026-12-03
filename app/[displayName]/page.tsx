import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getUserByDisplayName, getLinksFromFirestore } from "@/lib/firestore/links";
import { PublicProfileClient } from "./PublicProfileClient";

export const dynamic = "force-dynamic";

interface PublicProfilePageProps {
  params: {
    displayName: string;
  };
}

const DEFAULT_PROFILE_METADATA: Metadata = {
  title: "프로필을 찾을 수 없습니다",
  description: "요청하신 마이링크 프로필을 찾을 수 없습니다.",
  robots: {
    index: false,
    follow: false,
  },
};

function safeDecodeDisplayName(raw: string): string | null {
  try {
    const decoded = decodeURIComponent(raw).trim();
    return decoded || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: PublicProfilePageProps): Promise<Metadata> {
  const decodedDisplayName = safeDecodeDisplayName(params.displayName);
  if (!decodedDisplayName) {
    return DEFAULT_PROFILE_METADATA;
  }

  try {
    const userProfile = await getUserByDisplayName(decodedDisplayName);
    if (!userProfile) {
      return DEFAULT_PROFILE_METADATA;
    }

    const name = userProfile.displayName || decodedDisplayName;
    const title =
      userProfile.handle && userProfile.handle !== name
        ? `${name} (@${userProfile.handle})`
        : name;
    const description =
      userProfile.tagline?.trim() ||
      userProfile.bio?.trim() ||
      `${name}님의 모든 링크와 프로필을 마이링크에서 확인해 보세요.`;

    return {
      title,
      description,
      openGraph: {
        title: `${title} | 마이링크 (MyLink)`,
        description,
        type: "profile",
      },
    };
  } catch {
    return DEFAULT_PROFILE_METADATA;
  }
}

export default async function PublicProfilePage({ params }: PublicProfilePageProps) {
  const decodedDisplayName = safeDecodeDisplayName(params.displayName);
  if (!decodedDisplayName) {
    notFound();
  }

  const userProfile = await getUserByDisplayName(decodedDisplayName);

  if (!userProfile) {
    notFound();
  }

  const allLinks = await getLinksFromFirestore(userProfile.uid);
  const publicLinks = allLinks.filter((item) => item.isActive !== false);

  return <PublicProfileClient userProfile={userProfile} initialLinks={publicLinks} />;
}
