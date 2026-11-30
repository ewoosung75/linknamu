import type { LinkItem } from "@/data/profile";

export default function LinkCard({ title, url }: Omit<LinkItem, "id">) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-h-16 w-full items-center justify-center break-keep rounded-2xl border border-white/70 bg-white/45 px-6 py-4 text-center font-semibold tracking-tight shadow-glass backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-glass-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink-soft active:translate-y-0 active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none"
    >
      {title}
    </a>
  );
}
