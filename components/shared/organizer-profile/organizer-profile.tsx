import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials } from "@/lib/utils/initials";

interface OrganizerProfileProps {
  image: string | null;
  name: string;
}

export default function OrganizerProfile({
  image,
  name,
}: OrganizerProfileProps) {
  return (
    <div className={"flex flex-row gap-2 items-center "}>
      <Avatar size="sm">
        {image && <AvatarImage src={image} alt={name} />}
        <AvatarFallback> {getInitials(name)}</AvatarFallback>
      </Avatar>
      <p className="text-xs line-clamp-2 text-muted-foreground text-center">
        {name}
      </p>
    </div>
  );
}
