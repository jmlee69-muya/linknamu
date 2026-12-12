type LinkCardProps = {
  title: string;
  url: string;
  emoji?: string;
  clickCount: number;
  onClick?: () => void;
};

export default function LinkCard({ title, url, emoji, clickCount, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative block w-full rounded-2xl border border-gray-200 bg-white px-14 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-emerald-500"
    >
      {emoji && (
        <span aria-hidden="true" className="mr-2">
          {emoji}
        </span>
      )}
      {title}
      <span
        className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-normal tabular-nums text-gray-400 dark:text-gray-500"
        aria-label={`클릭 ${clickCount}회`}
      >
        {clickCount.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
