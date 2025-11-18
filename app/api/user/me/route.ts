import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import type { CurrentUser } from "@/fetures/posts/api/types/post";

const DATA_DIR = path.join(process.cwd(), "mocks/data");
const CURRENT_USER_FILE = path.join(DATA_DIR, "currentUser.json");

// 현재 사용자 정보 조회
export async function GET() {
  try {
    const fileContent = await fs.readFile(CURRENT_USER_FILE, "utf-8");
    const currentUser: CurrentUser = JSON.parse(fileContent);
    return NextResponse.json(currentUser);
  } catch (error) {
    console.error("사용자 정보 조회 실패:", error);
    return NextResponse.json(
      { error: "사용자 정보를 불러오는데 실패했습니다." },
      { status: 500 }
    );
  }
}
