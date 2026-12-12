export type LinkItem = {
  id: string;
  title: string;
  url: string;
  /** 카드 제목 앞에 표시할 이모지 (선택) */
  emoji?: string;
};

export type ProfileData = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로(예: "/profile.jpg") 또는 next.config.mjs에 허용된 외부 URL. 비워 두면 이름 첫 글자를 표시합니다. */
  imageUrl?: string;
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값입니다. 실제 이름·소개·사진·링크로 바꿔 주세요.
export const profile: ProfileData = {
  name: "이정무",
  bio: "정보통신 고급기술자 | 정보시스템 감리원으로 인공지능보안에 관심이 많아요",
  imageUrl: "https://placehold.co/320x320/orange/white/png",
  links: [
    { id: "github", title: "GitHub", emoji: "🐙", url: "https://github.com/your-id" },
    { id: "linkedin", title: "LinkedIn", emoji: "💼", url: "https://www.linkedin.com/in/your-id" },
    { id: "blog", title: "Blog", emoji: "✍️", url: "https://your-blog.example.com" },
  ],
};
