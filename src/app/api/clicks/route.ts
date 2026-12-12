import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { profile } from "@/data/profile";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const linkIds = new Set(profile.links.map((link) => link.id));

/** 모든 링크의 클릭 수를 한 번에 반환합니다. 예: { "counts": { "github": 42 } } */
export async function GET() {
  try {
    const collection = await getClicksCollection();
    const docs = await collection.find({ _id: { $in: Array.from(linkIds) } }).toArray();
    const counts: Record<string, number> = {};
    for (const doc of docs) counts[doc._id] = doc.count;
    return NextResponse.json({ counts });
  } catch (error) {
    console.error("[GET /api/clicks]", error);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** 요청 본문 { "id": "github" } 의 링크 클릭 수를 1 늘립니다. */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청 본문입니다." }, { status: 400 });
  }
  // 프로필에 등록된 링크만 허용해 임의의 문서가 생기지 않게 합니다.
  if (typeof id !== "string" || !linkIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const collection = await getClicksCollection();
    const doc = await collection.findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: doc?.count ?? 1 });
  } catch (error) {
    console.error("[POST /api/clicks]", error);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
