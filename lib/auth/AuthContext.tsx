"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  User,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";
import { UserProfile } from "@/types/link";
import {
  syncUserProfileToFirestore,
  subscribeUserProfileFromFirestore,
} from "@/lib/firestore/links";

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  isLoggingIn: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userProfile: null,
  loading: true,
  isLoggingIn: false,
  loginWithGoogle: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);

  useEffect(() => {
    let profileUnsub: (() => void) | null = null;

    const authUnsub = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (profileUnsub) {
        profileUnsub();
        profileUnsub = null;
      }

      if (currentUser) {
        try {
          // Firestore users/{user.uid} 에 기본 정보 동기화 및 생성
          const profile = await syncUserProfileToFirestore(currentUser);
          setUserProfile(profile);

          // 실시간 프로필 변경 감지
          profileUnsub = subscribeUserProfileFromFirestore(
            currentUser.uid,
            (updatedProfile) => {
              if (updatedProfile) {
                setUserProfile(updatedProfile);
              }
            }
          );
        } catch (error) {
          console.error("Error syncing user profile:", error);
        }
      } else {
        setUserProfile(null);
      }

      setLoading(false);
    });

    return () => {
      authUnsub();
      if (profileUnsub) {
        profileUnsub();
      }
    };
  }, []);

  const loginWithGoogle = async () => {
    try {
      setIsLoggingIn(true);
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user) {
        const profile = await syncUserProfileToFirestore(result.user);
        setUserProfile(profile);
      }
    } catch (error: any) {
      // 사용자가 팝업을 닫은 경우 등은 조용히 처리하거나 로깅
      if (error?.code !== "auth/popup-closed-by-user") {
        console.error("Google login error:", error);
        throw error;
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
      setUser(null);
      setUserProfile(null);
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        loading,
        isLoggingIn,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
