type LinkCardProps = {
  title: string;
  url: string;
  emoji?: string;
};

export default function LinkCard({ title, url, emoji }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-emerald-500"
    >
      {emoji && (
        <span aria-hidden="true" className="mr-2">
          {emoji}
        </span>
      )}
      {title}
    </a>
  );
}
