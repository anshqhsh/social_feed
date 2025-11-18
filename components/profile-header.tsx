"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar, Check } from "lucide-react";
import dayjs from "dayjs";
import "dayjs/locale/ko";

interface ProfileHeaderProps {
  user?: {
    id: string;
    name: string;
    username: string;
    profileImage: string;
    verified: boolean;
  };
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  if (!user) return null;

  return (
    <div className="border-b border-border">
      {/* 프로필 정보 */}
      <div className="px-4 pt-4 pb-4">
        <div className="mb-4">
          <Avatar className="h-24 w-24 mb-4">
            <AvatarImage src={user.profileImage} alt={user.name} />
            <AvatarFallback className="text-2xl">
              {user.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        </div>
        {/* 사용자 정보 */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-bold">{user.name}</h2>
            {user.verified && (
              <Check className="h-5 w-5 text-blue-500 fill-blue-500" />
            )}
          </div>
          <p className="text-muted-foreground mb-3">@{user.username}</p>
        </div>
      </div>
    </div>
  );
}
