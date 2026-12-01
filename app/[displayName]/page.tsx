import React from "react";
import { notFound } from "next/navigation";
import { getUserByDisplayName, getLinksFromFirestore } from "@/lib/firestore/links";
import { PublicProfileClient } from "./PublicProfileClient";

export const dynamic = "force-dynamic";

interface PublicProfilePageProps {
  params: {
    displayName: string;
  };
}

export default async function PublicProfilePage({ params }: PublicProfilePageProps) {
  let decodedDisplayName = params.displayName;
  try {
    decodedDisplayName = decodeURIComponent(params.displayName);
  } catch {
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
