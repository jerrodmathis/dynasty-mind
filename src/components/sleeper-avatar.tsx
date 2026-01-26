import { getSleeperAvatarUrl } from "@/utils/sleeper";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ComponentProps } from "react";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);

  if (parts.length === 0 || !parts[0]) return "";

  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";

  return (first + last).toUpperCase();
}

export function SleeperAvatar({
  avatar,
  name,
  ...props
}: ComponentProps<typeof Avatar> & {
  avatar: string;
  name: string;
}) {
  return (
    <Avatar {...props}>
      <AvatarImage src={avatar} alt={name} />
      <AvatarFallback className="rounded-lg">
        {getInitials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
