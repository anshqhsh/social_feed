"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { useInitializeUser } from "@/hooks/use-initialize-user";

export function Providers({ children }: { children: React.ReactNode }) {
  useInitializeUser();
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1분
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    // MSW 비활성화 - 직접 JSON 파일 사용
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
