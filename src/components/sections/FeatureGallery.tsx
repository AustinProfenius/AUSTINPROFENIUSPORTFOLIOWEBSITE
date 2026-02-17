import Image from "next/image";

interface GalleryImage {
  src: string;
  title: string;
  description: string;
}

interface FeatureGalleryProps {
  images: GalleryImage[];
}

export function FeatureGallery({ images }: FeatureGalleryProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {images.map((image) => (
        <div
          key={image.title}
          className="group relative rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800"
        >
          <div className="relative aspect-video bg-neutral-200 dark:bg-neutral-800">
            <Image
              src={image.src}
              alt={image.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <h4 className="font-semibold text-white text-sm">{image.title}</h4>
            <p className="text-xs text-neutral-300">{image.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
