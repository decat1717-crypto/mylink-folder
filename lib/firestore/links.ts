import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  updateDoc,
  doc,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
  onSnapshot,
} from "firebase/firestore";
import { User } from "firebase/auth";
import { db } from "@/lib/firebase";
import { LinkItem, UserProfile } from "@/types/link";

// Firestore 기본 컬렉션 상수
export const USERS_COLLECTION = "users";
export const DEFAULT_USER_DOC = "anonymous";
export const LINKS_SUBCOLLECTION = "links";

/**
 * 유저별 링크 컬렉션 레퍼런스 반환
 * 경로: users/{userId}/links
 */
export const getLinksCollectionRef = (userId: string = DEFAULT_USER_DOC) =>
  collection(db, USERS_COLLECTION, userId, LINKS_SUBCOLLECTION);

/**
 * 특정 링크 문서 레퍼런스 반환
 * 경로: users/{userId}/links/{linkId}
 */
export const getLinkDocRef = (userId: string = DEFAULT_USER_DOC, linkId: string) =>
  doc(db, USERS_COLLECTION, userId, LINKS_SUBCOLLECTION, linkId);

/**
 * 유저 프로필 문서 레퍼런스 반환
 * 경로: users/{userId}
 */
export const getUserDocRef = (userId: string) =>
  doc(db, USERS_COLLECTION, userId);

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
 * Firestore users/{user.uid} 에 구글 로그인 유저 프로필을 동기화하고 가져옵니다.
 */
export async function syncUserProfileToFirestore(user: User): Promise<UserProfile> {
  const userDocRef = getUserDocRef(user.uid);
  const snap = await getDoc(userDocRef);

  // display name 및 handle은 이메일 앞부분(아이디) 사용
  const emailPrefix = user.email ? user.email.split("@")[0] : null;
  const defaultDisplayName = emailPrefix || user.displayName || "크리에이터";
  const defaultHandle = emailPrefix
    ? emailPrefix.toLowerCase().replace(/[^a-z0-9_]/g, "")
    : user.uid.slice(0, 8);

  if (!snap.exists()) {
    // 최초 로그인: 신규 유저 프로필 문서 생성
    const newProfile: UserProfile = {
      uid: user.uid,
      email: user.email,
      displayName: defaultDisplayName,
      photoURL: user.photoURL,
      handle: defaultHandle || "creator",
      tagline: "나만의 멋진 링크를 모아두는 공간이에요",
      bio: "반가워요! 제 모든 활동 채널을 한곳에서 확인해보세요.",
      badgeText: "실시간 동기화 중",
      location: "대한민국",
      createdAt: new Date().toISOString(),
    };

    await setDoc(userDocRef, {
      ...newProfile,
      serverCreatedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return newProfile;
  } else {
    // 기존 유저: 최신 인증 정보 및 이메일 기반 display name 동기화
    const existing = snap.data();
    const updatedData: Partial<UserProfile> = {
      email: user.email || existing.email,
      displayName: existing.displayName || defaultDisplayName,
      photoURL: user.photoURL || existing.photoURL,
    };

    await updateDoc(userDocRef, {
      ...updatedData,
      lastLoginAt: serverTimestamp(),
    });

    return {
      uid: user.uid,
      email: updatedData.email ?? existing.email,
      displayName: updatedData.displayName ?? existing.displayName ?? defaultDisplayName,
      photoURL: updatedData.photoURL ?? existing.photoURL,
      handle: existing.handle || defaultHandle,
      tagline: existing.tagline || "나만의 멋진 링크를 모아두는 공간이에요",
      bio: existing.bio || "반가워요! 제 모든 활동 채널을 한곳에서 확인해보세요.",
      badgeText: existing.badgeText || "실시간 동기화 중",
      location: existing.location || "대한민국",
      createdAt: existing.createdAt || new Date().toISOString(),
    };
  }
}

/**
 * Firestore users/{userId} 경로에서 유저 프로필을 조회합니다.
 */
export async function getUserProfileFromFirestore(userId: string): Promise<UserProfile | null> {
  try {
    const userDocRef = getUserDocRef(userId);
    const snap = await getDoc(userDocRef);
    if (!snap.exists()) return null;
    return snap.data() as UserProfile;
  } catch (error) {
    console.error("Failed to fetch user profile:", error);
    return null;
  }
}

/**
 * Firestore users 컬렉션에서 displayName으로 유저 프로필을 조회합니다.
 */
export async function getUserByDisplayName(displayName: string): Promise<UserProfile | null> {
  const trimmed = displayName.trim();
  if (!trimmed) return null;

  try {
    const usersRef = collection(db, USERS_COLLECTION);
    const q = query(usersRef, where("displayName", "==", trimmed));
    const snapshot = await getDocs(q);

    if (snapshot.empty) {
      return null;
    }

    const docSnap = snapshot.docs[0];
    const data = docSnap.data();
    return {
      uid: data.uid || docSnap.id,
      email: data.email ?? null,
      displayName: data.displayName ?? trimmed,
      photoURL: data.photoURL ?? null,
      handle: data.handle || trimmed,
      tagline: data.tagline,
      bio: data.bio,
      badgeText: data.badgeText,
      location: data.location,
      createdAt: data.createdAt,
    };
  } catch (error) {
    console.error("Failed to fetch user by displayName:", error);
    return null;
  }
}

/**
 * Firestore users/{userId} 경로의 유저 프로필을 실시간 구독합니다.
 */
export function subscribeUserProfileFromFirestore(
  userId: string,
  onUpdate: (profile: UserProfile | null) => void,
  onError?: (error: Error) => void
): () => void {
  const userDocRef = getUserDocRef(userId);
  return onSnapshot(
    userDocRef,
    (snap) => {
      if (snap.exists()) {
        onUpdate(snap.data() as UserProfile);
      } else {
        onUpdate(null);
      }
    },
    (err) => {
      console.warn("Failed to subscribe user profile:", err);
      if (onError) onError(err);
    }
  );
}

/**
 * Firestore users 컬렉션에서 이미 다른 사용자가 사용 중인 displayName인지 중복 확인합니다.
 * @param displayName 확인할 닉네임
 * @param currentUserId 현재 로그인한 사용자의 UID (자신의 기존 닉네임은 중복 대상에서 제외)
 * @returns true: 중복(이미 다른 사용자가 사용 중), false: 사용 가능
 */
export async function checkDisplayNameDuplicate(
  displayName: string,
  currentUserId?: string
): Promise<boolean> {
  const trimmed = displayName.trim();
  if (!trimmed) return false;

  try {
    const usersRef = collection(db, USERS_COLLECTION);
    const q = query(usersRef, where("displayName", "==", trimmed));
    const snapshot = await getDocs(q);

    // 검색된 문서 중 현재 사용자가 아닌 다른 사용자의 문서가 하나라도 있으면 중복
    return snapshot.docs.some((docSnap) => docSnap.id !== currentUserId);
  } catch (error) {
    console.error("닉네임 중복 확인 실패:", error);
    throw error;
  }
}

/**
 * Firestore users/{userId} 경로의 유저 프로필 정보를 업데이트합니다.
 */
export async function updateUserProfileInFirestore(
  userId: string,
  profileData: Partial<UserProfile>
): Promise<void> {
  const userDocRef = getUserDocRef(userId);
  const dataToUpdate: Record<string, any> = {
    ...profileData,
    updatedAt: serverTimestamp(),
  };

  Object.keys(dataToUpdate).forEach((key) => {
    if (dataToUpdate[key] === undefined) {
      delete dataToUpdate[key];
    }
  });

  await updateDoc(userDocRef, dataToUpdate);
}

/**
 * 새 링크를 Firestore users/{userId}/links 경로에 추가합니다.
 */
export async function addLinkToFirestore(
  linkData: Omit<LinkItem, "id">
): Promise<LinkItem>;
export async function addLinkToFirestore(
  userId: string,
  linkData: Omit<LinkItem, "id">
): Promise<LinkItem>;
export async function addLinkToFirestore(
  userIdOrLink: string | Omit<LinkItem, "id">,
  maybeLinkData?: Omit<LinkItem, "id">
): Promise<LinkItem> {
  const userId = typeof userIdOrLink === "string" ? userIdOrLink : DEFAULT_USER_DOC;
  const linkData = typeof userIdOrLink === "string" ? maybeLinkData! : userIdOrLink;

  const colRef = getLinksCollectionRef(userId);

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
 * Firestore users/{userId}/links 경로에서 링크 목록을 조회합니다. (createdAt 기준 최신순 정렬)
 */
export async function getLinksFromFirestore(
  userId: string = DEFAULT_USER_DOC
): Promise<LinkItem[]> {
  const colRef = getLinksCollectionRef(userId);

  try {
    const q = query(colRef, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    const items = snapshot.docs.map(mapDocToLinkItem);
    items.sort(
      (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
    return items;
  } catch (err) {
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
 * Firestore users/{userId}/links 컬렉션을 실시간으로 구독합니다. (createdAt 내림차순 정렬)
 */
export function subscribeLinksFromFirestore(
  onUpdate: (links: LinkItem[]) => void,
  onError?: (error: Error) => void
): () => void;
export function subscribeLinksFromFirestore(
  userId: string,
  onUpdate: (links: LinkItem[]) => void,
  onError?: (error: Error) => void
): () => void;
export function subscribeLinksFromFirestore(
  userIdOrCallback: string | ((links: LinkItem[]) => void),
  callbackOrError?: ((links: LinkItem[]) => void) | ((error: Error) => void),
  maybeOnError?: (error: Error) => void
): () => void {
  let userId = DEFAULT_USER_DOC;
  let onUpdate: (links: LinkItem[]) => void;
  let onError: ((error: Error) => void) | undefined;

  if (typeof userIdOrCallback === "string") {
    userId = userIdOrCallback;
    onUpdate = callbackOrError as (links: LinkItem[]) => void;
    onError = maybeOnError;
  } else {
    onUpdate = userIdOrCallback;
    onError = callbackOrError as (error: Error) => void;
  }

  const colRef = getLinksCollectionRef(userId);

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
 * Firestore users/{userId}/links 경로의 특정 링크를 수정합니다.
 */
export async function updateLinkInFirestore(
  linkId: string,
  updateData: Partial<Omit<LinkItem, "id">>
): Promise<void>;
export async function updateLinkInFirestore(
  userId: string,
  linkId: string,
  updateData: Partial<Omit<LinkItem, "id">>
): Promise<void>;
export async function updateLinkInFirestore(
  userIdOrLinkId: string,
  linkIdOrUpdateData: string | Partial<Omit<LinkItem, "id">>,
  maybeUpdateData?: Partial<Omit<LinkItem, "id">>
): Promise<void> {
  let userId = DEFAULT_USER_DOC;
  let linkId: string;
  let updateData: Partial<Omit<LinkItem, "id">>;

  if (maybeUpdateData !== undefined) {
    userId = userIdOrLinkId;
    linkId = linkIdOrUpdateData as string;
    updateData = maybeUpdateData;
  } else {
    linkId = userIdOrLinkId;
    updateData = linkIdOrUpdateData as Partial<Omit<LinkItem, "id">>;
  }

  const docRef = getLinkDocRef(userId, linkId);
  const dataToUpdate: Record<string, any> = {
    ...updateData,
    updatedAt: serverTimestamp(),
  };

  Object.keys(dataToUpdate).forEach((key) => {
    if (dataToUpdate[key] === undefined) {
      delete dataToUpdate[key];
    }
  });

  await updateDoc(docRef, dataToUpdate);
}

/**
 * Firestore users/{userId}/links 경로에서 링크를 삭제합니다.
 */
export async function deleteLinkFromFirestore(linkId: string): Promise<void>;
export async function deleteLinkFromFirestore(
  userId: string,
  linkId: string
): Promise<void>;
export async function deleteLinkFromFirestore(
  userIdOrLinkId: string,
  maybeLinkId?: string
): Promise<void> {
  const userId = maybeLinkId ? userIdOrLinkId : DEFAULT_USER_DOC;
  const linkId = maybeLinkId ? maybeLinkId : userIdOrLinkId;

  const docRef = getLinkDocRef(userId, linkId);
  await deleteDoc(docRef);
}
