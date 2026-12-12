import Profile from "@/components/Profile";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

/**
 * 메인 페이지 (wireframe.png 기준)
 * 위: 원형 프로필 사진 → 이름 → 한 줄 소개
 * 아래: 링크 카드 목록 (세로 배치)
 */
export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 py-14 sm:py-20">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>

      <Profile name={profile.name} bio={profile.bio} imageUrl={profile.imageUrl} />

      <nav aria-label="링크 목록" className="mt-10 w-full">
        <LinkList links={profile.links} />
      </nav>
    </main>
  );
}
