import { MongoClient } from "mongodb";

// 요청마다(그리고 개발 중 코드가 다시 로드될 때마다) 연결이 새로 생기지 않도록
// 전역에 보관해 재사용한다.
const globalForMongo = globalThis as typeof globalThis & {
  mongoClientPromise?: Promise<MongoClient>;
};

function getClient() {
  if (!globalForMongo.mongoClientPromise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경 변수가 설정되지 않았습니다.");
    }

    globalForMongo.mongoClientPromise = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    })
      .connect()
      .catch((error) => {
        // 실패한 연결은 버려서 다음 요청에서 다시 시도할 수 있게 한다.
        globalForMongo.mongoClientPromise = undefined;
        throw error;
      });
  }

  return globalForMongo.mongoClientPromise;
}

/** MONGODB_URI에 적힌 데이터베이스를 돌려준다. */
export async function getDb() {
  return (await getClient()).db();
}
