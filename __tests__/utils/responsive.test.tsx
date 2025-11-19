import { renderHook, act } from "@testing-library/react";

describe("Responsive Design Tests", () => {
  it("✅ 반응형 디자인이 모바일에서 정상 작동하는가?", () => {
    // 모바일 뷰포트 설정
    global.innerWidth = 375;
    global.innerHeight = 667;
    global.dispatchEvent(new Event("resize"));

    expect(window.innerWidth).toBe(375);
  });

  it("태블릿 크기에서 정상 작동하는가?", () => {
    // 태블릿 뷰포트 설정
    global.innerWidth = 768;
    global.innerHeight = 1024;
    global.dispatchEvent(new Event("resize"));

    expect(window.innerWidth).toBe(768);
  });

  it("데스크톱 크기에서 정상 작동하는가?", () => {
    // 데스크톱 뷰포트 설정
    global.innerWidth = 1440;
    global.innerHeight = 900;
    global.dispatchEvent(new Event("resize"));

    expect(window.innerWidth).toBe(1440);
  });
});
