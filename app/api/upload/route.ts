import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { writeFile } from "fs/promises";
import {
  MAX_IMAGE_FILE_SIZE_BYTES,
  MAX_IMAGE_FILE_SIZE_MB,
} from "@/constants/policy";

const UPLOAD_DIR = path.join(process.cwd(), "public/images");

// 이미지 업로드
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll("images") as File[];

    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: "업로드할 이미지가 없습니다." },
        { status: 400 }
      );
    }

    // 업로드 디렉토리가 없으면 생성
    try {
      await fs.access(UPLOAD_DIR);
    } catch {
      await fs.mkdir(UPLOAD_DIR, { recursive: true });
    }

    const uploadedUrls: string[] = [];

    for (const file of files) {
      // 파일 검증
      if (!file.type.startsWith("image/")) {
        return NextResponse.json(
          { error: "이미지 파일만 업로드 가능합니다." },
          { status: 400 }
        );
      }

      // 파일 크기 제한
      if (file.size > MAX_IMAGE_FILE_SIZE_BYTES) {
        return NextResponse.json(
          {
            error: `이미지 크기는 ${MAX_IMAGE_FILE_SIZE_MB}MB 이하여야 합니다.`,
          },
          { status: 400 }
        );
      }

      // 고유한 파일명 생성 (타임스탬프 + 랜덤)
      const timestamp = Date.now();
      const randomStr = Math.random().toString(36).substring(2, 15);
      const extension = file.name.split(".").pop() || "jpg";
      const filename = `${timestamp}-${randomStr}.${extension}`;

      // 파일 저장
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const filePath = path.join(UPLOAD_DIR, filename);
      await writeFile(filePath, buffer);

      // URL 생성 (public/ 이후 경로)
      uploadedUrls.push(`/images/${filename}`);
    }

    return NextResponse.json({ urls: uploadedUrls }, { status: 201 });
  } catch (error) {
    console.error("이미지 업로드 실패:", error);
    return NextResponse.json(
      { error: "이미지 업로드에 실패했습니다." },
      { status: 500 }
    );
  }
}
