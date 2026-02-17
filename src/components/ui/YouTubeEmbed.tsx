interface YouTubeEmbedProps {
  url: string;
  title?: string;
  className?: string;
}

function getYouTubeId(url: string): string | null {
  const patterns = [
    /youtu\.be\/([^?&]+)/,
    /youtube\.com\/watch\?v=([^?&]+)/,
    /youtube\.com\/shorts\/([^?&]+)/,
    /youtube\.com\/embed\/([^?&]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

function isShort(url: string): boolean {
  return /youtube\.com\/shorts\//.test(url);
}

export function YouTubeEmbed({ url, title, className }: YouTubeEmbedProps) {
  const videoId = getYouTubeId(url);
  if (!videoId) return null;

  const short = isShort(url);

  return (
    <div
      className={`rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 ${className ?? ""}`}
    >
      <div
        className={short ? "relative w-full max-w-sm mx-auto" : "relative w-full"}
        style={short ? { aspectRatio: "9/16" } : { aspectRatio: "16/9" }}
      >
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?rel=0`}
          title={title ?? "YouTube video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    </div>
  );
}
