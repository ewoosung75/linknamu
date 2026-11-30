export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 */
  imageUrl: string;
};

export type LinkItem = {
  /** 클릭 수 집계에서 링크를 구분하는 값. 한 번 정하면 바꾸지 않는다. */
  id: string;
  title: string;
  url: string;
};

export const profile: Profile = {
  name: "김클로",
  bio: "세계 최강 바이브 코더",
  imageUrl: "/profile.svg",
};

// TODO: 실제 내 주소로 바꿔 주세요.
export const links: LinkItem[] = [
  { id: "github", title: "깃허브", url: "https://github.com/ewoosung75" },
  { id: "blog", title: "블로그", url: "https://velog.io" },
  { id: "instagram", title: "Instagram", url: "https://www.instagram.com" },
  { id: "youtube", title: "YouTube", url: "https://www.youtube.com" },
];
