import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
  onSnapshot,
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
 * Firestore 문서 데이터를 LinkItem 인터페이스로 변환합니다.
 */
function mapDocToLinkItem(docSnap: any): LinkItem {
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
  };
}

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
    createdAt: docToSave.createdAt,
  };
}

/**
 * Firestore users/anonymous/links 경로에서 링크 목록을 조회합니다. (createdAt 기준 최신순 정렬)
 */
export async function getLinksFromFirestore(): Promise<LinkItem[]> {
  const colRef = getLinksCollectionRef();

  try {
    const q = query(colRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    const items = snapshot.docs.map(mapDocToLinkItem);
    items.sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
    return items;
  } catch (err) {
    // orderBy 실패 시 fallback (인덱스 미설정 등 대비)
    console.warn("Firestore ordered query failed, falling back to simple getDocs", err);
    const snapshot = await getDocs(colRef);
    const items = snapshot.docs.map(mapDocToLinkItem);
    items.sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
    return items;
  }
}

/**
 * Firestore users/anonymous/links 컬렉션을 실시간으로 구독합니다. (createdAt 내림차순 정렬)
 * 링크가 추가되거나 변경되면 콜백이 즉시 호출되어 목록을 최신 상태로 유지합니다.
 * @returns 구독 해제 함수(unsubscribe)
 */
export function subscribeLinksFromFirestore(
  onUpdate: (links: LinkItem[]) => void,
  onError?: (error: Error) => void
): () => void {
  const colRef = getLinksCollectionRef();

  try {
    const q = query(colRef, orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items = snapshot.docs.map(mapDocToLinkItem);
        items.sort(
          (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
        onUpdate(items);
      },
      (err) => {
        console.warn("Firestore onSnapshot with orderBy failed, falling back without orderBy:", err);
        try {
          const fallbackUnsub = onSnapshot(
            colRef,
            (snapshot) => {
              const items = snapshot.docs.map(mapDocToLinkItem);
              items.sort(
                (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
              );
              onUpdate(items);
            },
            (fallbackErr) => {
              console.error("Firestore onSnapshot fallback failed:", fallbackErr);
              if (onError) onError(fallbackErr);
            }
          );
          return fallbackUnsub;
        } catch (innerErr: any) {
          if (onError) onError(innerErr);
        }
      }
    );

    return unsubscribe;
  } catch (err: any) {
    console.error("Failed to subscribe to Firestore links:", err);
    if (onError) onError(err);
    return () => {};
  }
}

/**
 * Firestore users/anonymous/links 경로의 특정 링크를 수정합니다.
 */
export async function updateLinkInFirestore(
  linkId: string,
  updateData: Partial<Omit<LinkItem, "id">>
): Promise<void> {
  const docRef = getLinkDocRef(linkId);
  const dataToUpdate: Record<string, any> = {
    ...updateData,
    updatedAt: serverTimestamp(),
  };

  // undefined 값 제거 (Firestore는 undefined 필드 허용 안 함)
  Object.keys(dataToUpdate).forEach((key) => {
    if (dataToUpdate[key] === undefined) {
      delete dataToUpdate[key];
    }
  });

  await updateDoc(docRef, dataToUpdate);
}

/**
 * Firestore users/anonymous/links 경로에서 링크를 삭제합니다.
 */
export async function deleteLinkFromFirestore(linkId: string): Promise<void> {
  const docRef = getLinkDocRef(linkId);
  await deleteDoc(docRef);
}
