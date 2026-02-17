import { cn } from "@/lib/utils";

interface BrowserMockupProps {
  url?: string;
  children: React.ReactNode;
  className?: string;
}

export function BrowserMockup({
  url = "localhost:3000",
  children,
  className,
}: BrowserMockupProps) {
  return (
    <div
      className={cn(
        "rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900",
        className
      )}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 bg-neutral-100 dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="px-4 py-1 rounded-full bg-neutral-200 dark:bg-neutral-700 text-xs text-neutral-500 dark:text-neutral-400 font-mono">
            {url}
          </div>
        </div>
        <div className="w-[54px]" />
      </div>
      {/* Content */}
      <div className="relative overflow-hidden">{children}</div>
    </div>
  );
}
