import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";

interface PhoneMockupProps {
  children: React.ReactNode;
  showPlayButton?: boolean;
  className?: string;
}

export function PhoneMockup({
  children,
  showPlayButton = false,
  className,
}: PhoneMockupProps) {
  return (
    <div
      className={cn(
        "relative inline-block rounded-[2rem] border-[8px] border-neutral-800 bg-neutral-900 shadow-2xl",
        className
      )}
    >
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-neutral-800 rounded-b-xl z-10" />

      {/* Screen */}
      <div className="relative overflow-hidden rounded-[1.5rem] bg-neutral-900 aspect-[9/19.5] w-full">
        {children}

        {/* Play button overlay */}
        {showPlayButton && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
              <Icon name="play_arrow" size={32} className="text-neutral-900 ml-1" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
