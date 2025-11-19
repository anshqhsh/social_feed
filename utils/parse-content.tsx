import React from "react";
import { Badge } from "@/components/ui/badge";

const HASHTAG_PATTERN = "#([0-9A-Za-z가-힣_]+)";

const createHashtagRegex = () => new RegExp(HASHTAG_PATTERN, "g");

/**
 * 내용에서 해시태그를 추출하여 데이터로 활용
 */
export function extractTags(content: string): string[] {
  const hashtagRegex = createHashtagRegex();
  const matches = Array.from(content.matchAll(hashtagRegex));
  const tags = matches.map((match) => match[1]);
  return Array.from(new Set(tags));
}

/**
 * 게시물 내용에서 해시태그를 파싱하여 스타일링
 * #해시태그 형식을 shadcn Badge로 변환
 */
export function parseContent(content: string): React.ReactNode[] {
  const hashtagRegex = createHashtagRegex();
  const parts: React.ReactNode[] = [];
  const matches = Array.from(content.matchAll(hashtagRegex));
  let lastIndex = 0;
  let partIndex = 0;

  if (matches.length === 0) {
    return [content];
  }

  for (const match of matches) {
    const matchIndex = match.index ?? 0;
    const fullMatch = match[0];

    if (matchIndex > lastIndex) {
      parts.push(
        <span key={`text-${partIndex++}`}>
          {content.substring(lastIndex, matchIndex)}
        </span>
      );
    }

    parts.push(
      <Badge
        key={`hashtag-${partIndex++}`}
        variant="default"
        className="mx-0.5 cursor-default select-text"
      >
        {fullMatch}
      </Badge>
    );

    lastIndex = matchIndex + fullMatch.length;
  }

  if (lastIndex < content.length) {
    parts.push(
      <span key={`text-${partIndex++}`}>{content.substring(lastIndex)}</span>
    );
  }

  return parts;
}
