import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "마이링크 프로필";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

interface DynamicOpenGraphProps {
  params: {
    displayName: string;
  };
}

interface FirestoreProfileFields {
  displayName?: { stringValue?: string };
  handle?: { stringValue?: string };
  tagline?: { stringValue?: string };
  badgeText?: { stringValue?: string };
  location?: { stringValue?: string };
}

async function fetchProfileViaRest(displayName: string) {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  if (!projectId) return null;

  const endpoint = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents:runQuery`;

  for (const fieldPath of ["displayName", "handle"]) {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: "users" }],
          where: {
            fieldFilter: {
              field: { fieldPath },
              op: "EQUAL",
              value: { stringValue: displayName },
            },
          },
          limit: 1,
        },
      }),
    });

    if (!res.ok) continue;
    const rows = (await res.json()) as Array<{
      document?: { fields?: FirestoreProfileFields };
    }>;
    const fields = rows?.[0]?.document?.fields;
    if (fields) {
      return {
        displayName: fields.displayName?.stringValue,
        handle: fields.handle?.stringValue,
        tagline: fields.tagline?.stringValue,
        badgeText: fields.badgeText?.stringValue,
        location: fields.location?.stringValue,
      };
    }
  }

  return null;
}

export default async function DynamicProfileOpenGraphImage({
  params,
}: DynamicOpenGraphProps) {
  let decodedDisplayName = params.displayName;
  try {
    decodedDisplayName = decodeURIComponent(params.displayName);
  } catch {
    decodedDisplayName = params.displayName;
  }

  let name = decodedDisplayName || "크리에이터";
  let handle = decodedDisplayName || "mylink";
  let tagline = "나만의 멋진 링크를 모아두는 공간이에요";
  let badgeText = "공개 프로필";
  let location = "대한민국";

  try {
    const userProfile = await fetchProfileViaRest(decodedDisplayName);
    if (userProfile) {
      name = userProfile.displayName || userProfile.handle || decodedDisplayName;
      handle = userProfile.handle || decodedDisplayName;
      tagline = userProfile.tagline || tagline;
      badgeText = userProfile.badgeText || badgeText;
      location = userProfile.location || location;
    }
  } catch {
    // Firestore REST 조회 실패 시 URL의 displayName 기반 기본값으로 안전하게 렌더링
  }

  const initialChar = name.trim() ? name.trim().charAt(0).toUpperCase() : "M";
  const truncatedTagline =
    tagline.length > 48 ? `${tagline.slice(0, 48)}...` : tagline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F9FAFB",
          padding: "48px 64px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* 상단 브랜드 헤더 바 */}
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            maxWidth: "980px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "34px",
                height: "34px",
                borderRadius: "10px",
                backgroundColor: "#3182F6",
                color: "#FFFFFF",
                fontSize: "17px",
                fontWeight: 700,
                marginRight: "10px",
              }}
            >
              M
            </div>
            <span
              style={{
                fontSize: "20px",
                fontWeight: 700,
                color: "#191F28",
              }}
            >
              마이링크
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E5E8EB",
              padding: "8px 16px",
              borderRadius: "999px",
              fontSize: "16px",
              fontWeight: 600,
              color: "#4E5968",
            }}
          >
            <span>@{handle}</span>
          </div>
        </div>

        {/* 메인 토스 스타일 프로필 카드 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            maxWidth: "980px",
            backgroundColor: "#FFFFFF",
            borderRadius: "32px",
            border: "1px solid #E5E8EB",
            padding: "48px",
            boxShadow: "0 12px 32px rgba(25, 31, 40, 0.06)",
          }}
        >
          {/* 프로필 상단: 아바타 + 닉네임 + 배지 + 한 줄 소개 */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              marginBottom: "36px",
            }}
          >
            {/* 원형 아바타 */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "112px",
                height: "112px",
                borderRadius: "999px",
                backgroundColor: "#E8F3FF",
                border: "3px solid #D1E6FF",
                color: "#3182F6",
                fontSize: "44px",
                fontWeight: 800,
                marginRight: "32px",
              }}
            >
              {initialChar}
            </div>

            {/* 닉네임 & 소개 */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: "12px",
                }}
              >
                <span
                  style={{
                    fontSize: "46px",
                    fontWeight: 800,
                    color: "#191F28",
                    letterSpacing: "-0.03em",
                    marginRight: "14px",
                  }}
                >
                  {name}
                </span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#E8F3FF",
                    color: "#3182F6",
                    fontSize: "16px",
                    fontWeight: 700,
                    padding: "6px 14px",
                    borderRadius: "10px",
                  }}
                >
                  <span>인증 크리에이터</span>
                </div>
              </div>

              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 500,
                  color: "#4E5968",
                  lineHeight: 1.4,
                }}
              >
                {truncatedTagline}
              </span>
            </div>
          </div>

          {/* 구분선 */}
          <div
            style={{
              display: "flex",
              width: "100%",
              height: "1px",
              backgroundColor: "#F2F4F6",
              marginBottom: "28px",
            }}
          />

          {/* 하단 활동 상태 & CTA 바 */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              {/* 활성 상태 뱃지 */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#F2F4F6",
                  padding: "10px 18px",
                  borderRadius: "999px",
                  marginRight: "12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    width: "10px",
                    height: "10px",
                    borderRadius: "999px",
                    backgroundColor: "#1a7f4b",
                    marginRight: "8px",
                  }}
                />
                <span
                  style={{
                    fontSize: "17px",
                    fontWeight: 700,
                    color: "#191F28",
                  }}
                >
                  {badgeText}
                </span>
              </div>

              {/* 지역 배지 */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: "#F9FAFB",
                  border: "1px solid #E5E8EB",
                  padding: "10px 18px",
                  borderRadius: "999px",
                }}
              >
                <span
                  style={{
                    fontSize: "17px",
                    fontWeight: 600,
                    color: "#6B7684",
                  }}
                >
                  📍 {location}
                </span>
              </div>
            </div>

            {/* 우측 CTA */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#3182F6",
                color: "#FFFFFF",
                padding: "12px 24px",
                borderRadius: "999px",
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              <span>모든 링크 보러가기 →</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
