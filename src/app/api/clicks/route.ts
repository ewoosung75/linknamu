import { connection } from "next/server";
import { links } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";

/** 모든 링크의 현재 클릭 수 */
export async function GET() {
  // 빌드 때 미리 만들어 두지 않고, 요청이 올 때마다 조회한다.
  await connection();

  try {
    const counts = await getClickCounts(links.map(({ id }) => id));
    return Response.json(counts);
  } catch (error) {
    console.error("클릭 수 조회 실패", error);
    return Response.json(
      { error: "클릭 수를 가져오지 못했습니다." },
      { status: 500 },
    );
  }
}
