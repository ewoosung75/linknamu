import type { LinkItem } from "@/data/profile";

export default function LinkCard({ title, url }: Omit<LinkItem, "id">) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-14 w-full items-center justify-center rounded-xl border border-foreground/15 px-4 py-3 text-center font-medium transition hover:-translate-y-0.5 hover:border-foreground/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {title}
    </a>
  );
}
