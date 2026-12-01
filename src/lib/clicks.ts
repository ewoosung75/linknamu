import { getDb } from "@/lib/mongodb";

/** 링크 id별 클릭 수 */
export type ClickCounts = Record<string, number>;

type ClickDocument = {
  /** 링크 id */
  _id: string;
  count: number;
};

async function getCollection() {
  return (await getDb()).collection<ClickDocument>("clicks");
}

/** 여러 링크의 클릭 수를 한 번의 조회로 가져온다. 기록이 없는 링크는 0이다. */
export async function getClickCounts(ids: string[]): Promise<ClickCounts> {
  const collection = await getCollection();
  const documents = await collection.find({ _id: { $in: ids } }).toArray();

  const counts: ClickCounts = Object.fromEntries(ids.map((id) => [id, 0]));
  for (const { _id, count } of documents) {
    counts[_id] = count;
  }
  return counts;
}

/** 클릭 수를 1 늘리고, 늘어난 값을 돌려준다. */
export async function incrementClickCount(id: string): Promise<number> {
  const collection = await getCollection();
  // $inc는 원자적이라 동시에 눌러도 클릭이 누락되지 않는다.
  const document = await collection.findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  if (!document) {
    throw new Error(`클릭 수를 저장하지 못했습니다: ${id}`);
  }
  return document.count;
}
