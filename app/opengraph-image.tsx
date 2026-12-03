import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "마이링크 (MyLink) | 나만의 모든 링크를 한곳에";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const PREVIEW_LINKS = [
  {
    emoji: "📸",
    title: "인스타그램",
    description: "일상과 작업 비하인드를 공유해요",
    category: "소셜",
  },
  {
    emoji: "📝",
    title: "브런치 스토리",
    description: "프로덕트 디자인 회고록 아카이브",
    category: "블로그",
  },
  {
    emoji: "💼",
    title: "노션 포트폴리오",
    description: "주요 프로젝트와 작업물을 모아뒀어요",
    category: "포트폴리오",
  },
];

const TRUST_POINTS = ["평생 무료 시작", "클라우드 자동 저장", "QR 코드 즉시 생성"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#F9FAFB",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* 좌측 히어로 카피 영역 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "560px",
            height: "100%",
            paddingTop: "12px",
            paddingBottom: "12px",
          }}
        >
          {/* 상단 브랜드 & 배지 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                marginBottom: "28px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "40px",
                  height: "40px",
                  borderRadius: "12px",
                  backgroundColor: "#3182F6",
                  color: "#FFFFFF",
                  fontSize: "20px",
                  fontWeight: 700,
                  marginRight: "12px",
                }}
              >
                M
              </div>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#191F28",
                  letterSpacing: "-0.02em",
                }}
              >
                마이링크
              </span>
              <span
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#8B95A1",
                  marginLeft: "8px",
                }}
              >
                MyLink
              </span>
            </div>

            {/* 히어로 필 배지 */}
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#E8F3FF",
                color: "#3182F6",
                padding: "8px 16px",
                borderRadius: "999px",
                fontSize: "17px",
                fontWeight: 700,
                marginBottom: "22px",
              }}
            >
              <span>✨ 내 모든 링크를 단 한 곳에</span>
            </div>

            {/* 메인 헤드라인 */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "48px",
                fontWeight: 800,
                lineHeight: 1.28,
                letterSpacing: "-0.03em",
                color: "#191F28",
                marginBottom: "20px",
              }}
            >
              <span>여기저기 흩어진 내 링크,</span>
              <div style={{ display: "flex", flexDirection: "row" }}>
                <span style={{ color: "#3182F6", marginRight: "10px" }}>
                  이제 딱 하나로
                </span>
                <span>정리해요</span>
              </div>
            </div>

            {/* 서브 설명 */}
            <div
              style={{
                display: "flex",
                fontSize: "20px",
                lineHeight: 1.55,
                color: "#4E5968",
                fontWeight: 500,
              }}
            >
              <span>
                복잡한 꾸미기 없이 주소만 입력하면 보기 좋은 나만의 프로필 페이지가 뚝딱 완성돼요.
              </span>
            </div>
          </div>

          {/* 하단 신뢰 포인트 */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            {TRUST_POINTS.map((point, index) => (
              <div
                key={point}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  marginRight: index < TRUST_POINTS.length - 1 ? "20px" : "0px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "18px",
                    height: "18px",
                    borderRadius: "999px",
                    backgroundColor: "#E8F3FF",
                    color: "#3182F6",
                    fontSize: "12px",
                    fontWeight: 700,
                    marginRight: "6px",
                  }}
                >
                  ✓
                </div>
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#6B7684",
                  }}
                >
                  {point}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 우측 미리보기 카드 목업 */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "450px",
            backgroundColor: "#FFFFFF",
            borderRadius: "28px",
            border: "1px solid #E5E8EB",
            padding: "28px",
            boxShadow: "0 12px 32px rgba(25, 31, 40, 0.08)",
          }}
        >
          {/* 카드 상단 상태 바 */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                backgroundColor: "#F2F4F6",
                color: "#6B7684",
                fontSize: "13px",
                fontWeight: 600,
                padding: "5px 12px",
                borderRadius: "999px",
              }}
            >
              <span>완성 예시 미리보기</span>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                color: "#1a7f4b",
                fontSize: "13px",
                fontWeight: 600,
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: "8px",
                  height: "8px",
                  borderRadius: "999px",
                  backgroundColor: "#1a7f4b",
                  marginRight: "6px",
                }}
              />
              <span>실시간 공유 중</span>
            </div>
          </div>

          {/* 미니 프로필 */}
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              paddingBottom: "20px",
              borderBottom: "1px solid #F2F4F6",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "56px",
                height: "56px",
                borderRadius: "999px",
                backgroundColor: "#E8F3FF",
                border: "1px solid #D1E6FF",
                color: "#3182F6",
                fontSize: "22px",
                fontWeight: 700,
                marginRight: "14px",
              }}
            >
              M
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "19px",
                    fontWeight: 700,
                    color: "#191F28",
                    marginRight: "8px",
                  }}
                >
                  김마이
                </span>
                <div
                  style={{
                    display: "flex",
                    backgroundColor: "#E8F3FF",
                    color: "#3182F6",
                    fontSize: "12px",
                    fontWeight: 600,
                    padding: "2px 8px",
                    borderRadius: "6px",
                  }}
                >
                  <span>크리에이터</span>
                </div>
              </div>
              <span
                style={{
                  fontSize: "14px",
                  color: "#6B7684",
                }}
              >
                작은 일상과 작업물을 기록해요
              </span>
            </div>
          </div>

          {/* 미니 링크 카드 리스트 */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            {PREVIEW_LINKS.map((link, idx) => (
              <div
                key={link.title}
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 16px",
                  borderRadius: "16px",
                  backgroundColor: "#F9FAFB",
                  border: "1px solid #F2F4F6",
                  marginBottom: idx < PREVIEW_LINKS.length - 1 ? "12px" : "0px",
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
                      width: "40px",
                      height: "40px",
                      borderRadius: "12px",
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #E5E8EB",
                      fontSize: "18px",
                      marginRight: "12px",
                    }}
                  >
                    {link.emoji}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        marginBottom: "2px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "15px",
                          fontWeight: 700,
                          color: "#191F28",
                          marginRight: "8px",
                        }}
                      >
                        {link.title}
                      </span>
                      <div
                        style={{
                          display: "flex",
                          backgroundColor: "#FFFFFF",
                          border: "1px solid #E5E8EB",
                          color: "#6B7684",
                          fontSize: "11px",
                          fontWeight: 600,
                          padding: "2px 7px",
                          borderRadius: "6px",
                        }}
                      >
                        <span>{link.category}</span>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#6B7684",
                      }}
                    >
                      {link.description}
                    </span>
                  </div>
                </div>
                <span
                  style={{
                    fontSize: "16px",
                    color: "#8B95A1",
                    fontWeight: 600,
                  }}
                >
                  ↗
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
