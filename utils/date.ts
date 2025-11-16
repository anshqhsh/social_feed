import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/ko";

dayjs.extend(relativeTime);
dayjs.locale("ko");

/**
 * 게시물 날짜를 포맷팅하는 함수
 * - 24시간 이내: 상대적 시간 표시 ("3분 전", "1시간 전")
 * - 24시간 이상: 날짜 형식 표시 ("1월 15일")
 *
 * TODO: 브라우저 시간에 따른 처리가 필요할 수 있음
 * - 현재는 dayjs가 자동으로 로컬 타임존으로 변환하지만,
 * - 서버에서 UTC로 저장된 날짜를 명시적으로 처리해야 할 수 있음
 * - 예: dayjs.utc(dateString).local() 사용 고려
 *
 * @param dateString ISO 날짜 문자열
 * @returns 포맷팅된 날짜 문자열
 */
export function formatPostDate(dateString: string): string {
  const date = dayjs(dateString);
  const now = dayjs();
  const diffInHours = now.diff(date, "hour");

  if (diffInHours < 24) {
    return date.fromNow();
  }
  return date.format("MMM D");
}
