import { NextResponse } from "next/server";
import mockData from "@/data/links.json";
import {
  addLinkToFirestore,
  getLinksFromFirestore,
  deleteLinkFromFirestore,
} from "@/lib/firestore/links";

// GET: Firestore users/anonymous/links 링크 목록 및 프로필 조회
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  try {
    let links = await getLinksFromFirestore();

    // Firestore에 등록된 링크가 아직 없는 경우 초기 mock 링크 데이터 제공
    if (links.length === 0) {
      links = [...mockData.data.links];
    }

    if (category && category !== "all") {
      links = links.filter((item) => item.category === category);
    }

    return NextResponse.json(
      {
        status: 200,
        success: true,
        message: "링크 목록을 성공적으로 조회했습니다.",
        data: {
          profile: mockData.data.profile,
          links,
        },
        pagination: {
          totalCount: links.length,
          page: 1,
          pageSize: 20,
          hasMore: false,
        },
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("GET /api/links Firestore error:", err);
    // Firestore 조회 실패 시 mockData fallback
    let fallbackLinks = [...mockData.data.links];
    if (category && category !== "all") {
      fallbackLinks = fallbackLinks.filter((item) => item.category === category);
    }

    return NextResponse.json(
      {
        status: 200,
        success: true,
        message: "링크 목록을 조회했습니다. (Fallback)",
        data: {
          profile: mockData.data.profile,
          links: fallbackLinks,
        },
      },
      { status: 200 }
    );
  }
}

// POST: Firestore users/anonymous/links 에 새 링크 추가
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, subtitle, url, category = "etc", emoji, icon } = body;

    if (!title || !url) {
      return NextResponse.json(
        {
          status: 400,
          success: false,
          error: "title과 url 필드는 필수값입니다.",
        },
        { status: 400 }
      );
    }

    const formattedUrl = url.startsWith("http") ? url : `https://${url}`;

    const newLink = await addLinkToFirestore({
      title,
      subtitle: subtitle || "바로가기",
      url: formattedUrl,
      category,
      icon: icon || "ExternalLink",
      emoji: emoji || "🔗",
      isPinned: false,
      isActive: true,
      clicks: 0,
      createdAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        status: 201,
        success: true,
        message: "새 링크가 Firestore(users/anonymous/links)에 성공적으로 추가되었습니다.",
        data: newLink,
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("POST /api/links Firestore error:", err);
    return NextResponse.json(
      {
        status: 500,
        success: false,
        error: err.message || "서버 오류가 발생했습니다.",
      },
      { status: 500 }
    );
  }
}

// DELETE: Firestore users/anonymous/links 에서 특정 링크 삭제
export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json(
      {
        status: 400,
        success: false,
        error: "id 쿼리 파라미터가 필요합니다.",
      },
      { status: 400 }
    );
  }

  try {
    await deleteLinkFromFirestore(id);

    return NextResponse.json(
      {
        status: 200,
        success: true,
        message: "링크가 성공적으로 삭제되었습니다.",
        data: { deletedId: id },
      },
      { status: 200 }
    );
  } catch (err: any) {
    console.error("DELETE /api/links Firestore error:", err);
    return NextResponse.json(
      {
        status: 500,
        success: false,
        error: err.message || "삭제 중 오류가 발생했습니다.",
      },
      { status: 500 }
    );
  }
}
