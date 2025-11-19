import { formatPostDate } from "@/utils/date";

describe("Date Formatting", () => {
  beforeEach(() => {
    // 현재 시간을 고정하여 테스트 일관성 유지
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2024-01-15T12:00:00Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("✅ 상대적 시간 표시가 정확한가? - 방금 전", () => {
    const justNow = new Date(Date.now() - 1000 * 30).toISOString(); // 30초 전
    const result = formatPostDate(justNow);
    expect(result).toContain("전");
  });

  it("✅ 상대적 시간 표시가 정확한가? - 몇 분 전", () => {
    const fiveMinutesAgo = new Date(Date.now() - 1000 * 60 * 5).toISOString();
    const result = formatPostDate(fiveMinutesAgo);
    expect(result).toContain("분 전");
  });

  it("✅ 상대적 시간 표시가 정확한가? - 1시간 전", () => {
    const oneHourAgo = new Date(Date.now() - 1000 * 60 * 60).toISOString();
    const result = formatPostDate(oneHourAgo);
    expect(result).toContain("시간 전");
  });

  it("✅ 상대적 시간 표시가 정확한가? - 24시간 이상은 날짜 형식", () => {
    const twoDaysAgo = new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString();
    const result = formatPostDate(twoDaysAgo);
    // 24시간 이상이면 날짜 형식 (예: "1월 13일")
    expect(result).not.toContain("전");
    expect(result).toMatch(/\d{1,2}월 \d{1,2}/);
  });

  it("✅ 상대적 시간 표시가 정확한가? - 여러 시간 전", () => {
    const threeHoursAgo = new Date(
      Date.now() - 1000 * 60 * 60 * 3
    ).toISOString();
    const result = formatPostDate(threeHoursAgo);
    expect(result).toContain("시간 전");
  });
});
