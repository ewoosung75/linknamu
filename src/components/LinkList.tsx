import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

export default function LinkList({ links }: { links: LinkItem[] }) {
  return (
    <ul className="flex w-full flex-col gap-4">
      {links.map(({ id, title, url }) => (
        <li key={id}>
          <LinkCard title={title} url={url} />
        </li>
      ))}
    </ul>
  );
}
