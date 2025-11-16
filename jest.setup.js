// Learn more: https://github.com/testing-library/jest-dom
require("@testing-library/jest-dom");

// MSW 서버 설정 (테스트 환경)
if (typeof window === "undefined") {
  const { server } = require("./mocks/server");

  // 모든 테스트 전에 서버 시작
  beforeAll(() => server.listen({ onUnhandledRequest: "bypass" }));

  // 각 테스트 후에 핸들러 리셋
  afterEach(() => server.resetHandlers());

  // 모든 테스트 후에 서버 종료
  afterAll(() => server.close());
}
