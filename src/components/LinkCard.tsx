import type { LinkItem } from "@/data/profile";

type LinkCardProps = Omit<LinkItem, "id"> & {
  count: number;
  /** 카드를 눌러 링크를 열 때 호출된다 */
  onVisit: () => void;
};

export default function LinkCard({
  title,
  url,
  count,
  onVisit,
}: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onVisit}
      // 마우스 가운데 버튼으로 새 탭에서 여는 경우도 센다.
      onAuxClick={(event) => {
        if (event.button === 1) onVisit();
      }}
      // 좌우 여백을 같게 두어, 클릭 수가 있어도 제목이 정중앙에 온다.
      className="relative flex min-h-16 w-full items-center justify-center break-keep rounded-2xl border border-white/70 bg-white/45 px-18 py-4 text-center font-semibold tracking-tight shadow-glass backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-glass-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ink-soft active:translate-y-0 active:scale-[0.99] motion-reduce:transform-none motion-reduce:transition-none"
    >
      {title}
      <span className="absolute top-1/2 right-5 -translate-y-1/2 text-xs font-medium tabular-nums text-ink-soft">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
