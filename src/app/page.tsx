import LinkList from "@/components/LinkList";
import ProfileHeader from "@/components/ProfileHeader";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-10 px-7 py-16 sm:gap-12 sm:py-24">
      <ProfileHeader {...profile} />
      <LinkList links={links} />
    </main>
  );
}
