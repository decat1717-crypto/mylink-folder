import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { LinkItem } from "@/types/link";

// Firestore 저장 경로: users/anonymous/links
export const USERS_COLLECTION = "users";
export const ANONYMOUS_DOC = "anonymous";
export const LINKS_SUBCOLLECTION = "links";

export const getLinksCollectionRef = () =>
  collection(db, USERS_COLLECTION, ANONYMOUS_DOC, LINKS_SUBCOLLECTION);

export const getLinkDocRef = (linkId: string) =>
  doc(db, USERS_COLLECTION, ANONYMOUS_DOC, LINKS_SUBCOLLECTION, linkId);

/**
 * 새 링크를 Firestore users/anonymous/links 경로에 추가합니다.
 */
export async function addLinkToFirestore(
  linkData: Omit<LinkItem, "id">
): Promise<LinkItem> {
  const colRef = getLinksCollectionRef();

  const docToSave = {
    title: linkData.title,
    subtitle: linkData.subtitle || "바로가기",
    url: linkData.url,
    category: linkData.category || "social",
    icon: linkData.icon || "ArrowUpRight",
    emoji: linkData.emoji || "🔗",
    isPinned: Boolean(linkData.isPinned),
    isActive: linkData.isActive !== false,
    clicks: linkData.clicks || 0,
    createdAt: linkData.createdAt || new Date().toISOString(),
    serverCreatedAt: serverTimestamp(),
  };

  const docRef = await addDoc(colRef, docToSave);

  return {
    ...linkData,
    id: docRef.id,
  };
}

/**
 * Firestore users/anonymous/links 경로에서 링크 목록을 조회합니다.
 */
export async function getLinksFromFirestore(): Promise<LinkItem[]> {
  const colRef = getLinksCollectionRef();

  try {
    const q = query(colRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      let createdAtStr = new Date().toISOString();

      if (typeof data.createdAt === "string") {
        createdAtStr = data.createdAt;
      } else if (data.createdAt instanceof Timestamp) {
        createdAtStr = data.createdAt.toDate().toISOString();
      } else if (data.serverCreatedAt instanceof Timestamp) {
        createdAtStr = data.serverCreatedAt.toDate().toISOString();
      }

      return {
        id: docSnap.id,
        title: data.title || "",
        subtitle: data.subtitle || "",
        url: data.url || "",
        category: data.category || "social",
        icon: data.icon || "ArrowUpRight",
        emoji: data.emoji || "🔗",
        isPinned: Boolean(data.isPinned),
        isActive: data.isActive !== false,
        clicks: data.clicks || 0,
        createdAt: createdAtStr,
      } as LinkItem;
    });
  } catch (err) {
    // orderBy 실패 시 fallback (인덱스 미설정 등 대비)
    console.warn("Firestore ordered query failed, falling back to simple getDocs", err);
    const snapshot = await getDocs(colRef);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        title: data.title || "",
        subtitle: data.subtitle || "",
        url: data.url || "",
        category: data.category || "social",
        icon: data.icon || "ArrowUpRight",
        emoji: data.emoji || "🔗",
        isPinned: Boolean(data.isPinned),
        isActive: data.isActive !== false,
        clicks: data.clicks || 0,
        createdAt: typeof data.createdAt === "string" ? data.createdAt : new Date().toISOString(),
      } as LinkItem;
    });
  }
}

/**
 * Firestore users/anonymous/links 경로에서 링크를 삭제합니다.
 */
export async function deleteLinkFromFirestore(linkId: string): Promise<void> {
  const docRef = getLinkDocRef(linkId);
  await deleteDoc(docRef);
}
