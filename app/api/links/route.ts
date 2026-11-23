import { NextResponse } from "next/server";
import mockData from "@/data/links.json";

// 메모리 상에서 Mock 상태 유지 (테스트/시연용)
let linksState = [...mockData.data.links];

// GET: 링크 목록 및 프로필 조회 Mock API
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  let filteredLinks = linksState;
  if (category && category !== "all") {
    filteredLinks = filteredLinks.filter((item) => item.category === category);
  }

  return NextResponse.json(
    {
      status: 200,
      success: true,
      message: "링크 목록을 성공적으로 조회했습니다.",
      data: {
        profile: mockData.data.profile,
        links: filteredLinks,
      },
      pagination: {
        totalCount: filteredLinks.length,
        page: 1,
        pageSize: 20,
        hasMore: false,
      },
    },
    { status: 200 }
  );
}

// POST: 새 링크 추가 Mock API
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, subtitle, url, category = "etc" } = body;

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

    const newLink = {
      id: `link-${Date.now()}`,
      title,
      subtitle: subtitle || "바로가기",
      url: url.startsWith("http") ? url : `https://${url}`,
      category,
      icon: "ExternalLink",
      emoji: body.emoji || "🔗",
      isPinned: false,
      isActive: true,
      clicks: 0,
      createdAt: new Date().toISOString(),
    };

    // 최상단에 새 링크 추가
    linksState = [newLink, ...linksState];

    return NextResponse.json(
      {
        status: 201,
        success: true,
        message: "새 링크가 성공적으로 추가되었습니다.",
        data: newLink,
      },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        status: 500,
        success: false,
        error: "서버 오류가 발생했습니다.",
      },
      { status: 500 }
    );
  }
}

// DELETE: 특정 링크 삭제 Mock API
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

  const initialLength = linksState.length;
  linksState = linksState.filter((item) => item.id !== id);

  if (linksState.length === initialLength) {
    return NextResponse.json(
      {
        status: 404,
        success: false,
        error: "해당 ID를 가진 링크를 찾을 수 없습니다.",
      },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      status: 200,
      success: true,
      message: "링크가 성공적으로 삭제되었습니다.",
      data: { deletedId: id },
    },
    { status: 200 }
  );
}
