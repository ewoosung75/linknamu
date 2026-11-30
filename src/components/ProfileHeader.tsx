import Image from "next/image";
import type { Profile } from "@/data/profile";

export default function ProfileHeader({ name, bio, imageUrl }: Profile) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 그림자 + 안쪽 하이라이트로 입체감을 준다 */}
      <div className="relative rounded-full bg-linear-to-b from-white to-white/50 p-1.5 shadow-avatar">
        <Image
          src={imageUrl}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          loading="eager"
          className="size-28 rounded-full object-cover"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-1.5 rounded-full shadow-[inset_0_2px_3px_rgb(255_255_255/0.6),inset_0_-4px_10px_rgb(120_60_30/0.18)]"
        />
      </div>
      <h1 className="mt-6 break-keep text-2xl font-bold tracking-tight">
        {name}
      </h1>
      <p className="mt-2 break-keep text-[0.9375rem] leading-relaxed text-ink-soft">
        {bio}
      </p>
    </header>
  );
}
