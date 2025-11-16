/**
 * 게시물 공유 URL 생성
 * @param postId 게시물 ID
 * @returns 공유 가능한 URL
 */
export function getPostShareUrl(postId: number): string {
  if (typeof window === "undefined") {
    return "";
  }
  // 게시물 상세 페이지 URL (또는 현재 페이지 + 해시)
  return `${window.location.origin}/posts/${postId}`;
}

/**
 * Web Share API를 사용하여 공유
 * 지원하지 않는 경우 클립보드에 복사
 * @param url 공유할 URL
 * @param title 공유 제목
 * @param text 공유 텍스트
 */
export async function shareContent(
  url: string,
  title?: string,
  text?: string
): Promise<boolean> {
  // Web Share API 지원 확인 (모바일 브라우저, 일부 데스크톱 브라우저)
  if (navigator.share) {
    try {
      await navigator.share({
        title: title || "게시물 공유",
        text: text || "",
        url: url,
      });
      return true;
    } catch (error) {
      // 사용자가 공유를 취소한 경우
      if ((error as Error).name === "AbortError") {
        return false;
      }
      // 다른 에러 발생 시 클립보드 복사로 fallback
    }
  }

  // Web Share API를 지원하지 않거나 실패한 경우 클립보드 복사
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch (error) {
    console.error("공유 실패:", error);
    return false;
  }
}
