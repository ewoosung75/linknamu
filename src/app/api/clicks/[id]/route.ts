import { links } from "@/data/profile";
import { incrementClickCount } from "@/lib/clicks";

/** 링크 하나의 클릭 수를 1 늘린다 */
export async function POST(
  _request: Request,
  { params }: RouteContext<"/api/clicks/[id]">,
) {
  const { id } = await params;

  // 등록된 링크만 기록한다. 아무 값이나 DB에 쌓이는 것을 막는다.
  if (!links.some((link) => link.id === id)) {
    return Response.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  try {
    return Response.json({ count: await incrementClickCount(id) });
  } catch (error) {
    console.error("클릭 수 저장 실패", error);
    return Response.json(
      { error: "클릭 수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
