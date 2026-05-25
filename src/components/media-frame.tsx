import { Image as ImageIcon, Play } from "lucide-react";
import Image from "next/image";

type MediaFrameProps = {
  type: string;
  title: string;
  description: string;
  target?: string;
  src?: string;
  mp4Src?: string;
  poster?: string;
  alt?: string;
  compact?: boolean;
};

export function MediaFrame({
  type,
  title,
  description,
  target,
  src,
  mp4Src,
  poster,
  alt,
  compact = false
}: MediaFrameProps) {
  const isVideo = type === "video";
  const Icon = isVideo ? Play : ImageIcon;
  const mediaSrc = src ?? "";
  const hasMedia = mediaSrc.length > 0;

  return (
    <article
      className={`media-frame motion-card ${hasMedia ? "media-frame-filled" : ""} ${
        compact ? "min-h-64" : "min-h-80"
      }`}
    >
      {hasMedia ? (
        <div className="media-frame-asset">
          {isVideo ? (
            <video
              aria-label={alt || title}
              autoPlay
              className="h-full w-full object-cover"
              loop
              muted
              playsInline
              poster={poster}
              preload="metadata"
            >
              <source src={mediaSrc} type="video/webm" />
              {mp4Src ? <source src={mp4Src} type="video/mp4" /> : null}
            </video>
          ) : (
            <Image
              alt={alt || title}
              className="object-cover"
              fill
              sizes={compact ? "(min-width: 768px) 32vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
              src={mediaSrc}
            />
          )}
        </div>
      ) : (
        <>
          <div className="absolute inset-0 cartography-grid opacity-45" />
          <div className="media-frame-standard" />
          <div className="media-frame-castle" />
        </>
      )}
      <div className="media-frame-scrim" />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-12 w-12 place-items-center rounded border border-amber-300/30 bg-black/40 text-amber-100 backdrop-blur">
            <Icon size={20} strokeWidth={1.9} />
          </span>
          <span className="rounded border border-white/10 bg-black/45 px-3 py-1 text-[0.64rem] font-bold uppercase text-zinc-300 backdrop-blur">
            {isVideo ? "Video" : "Imagem"}
          </span>
        </div>
        <div>
          {target ? (
            <p className="text-[0.66rem] font-bold uppercase text-amber-200">
              Slot: {target}
            </p>
          ) : null}
          <h3 className="display mt-2 text-2xl text-white">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-zinc-300">{description}</p>
        </div>
      </div>
    </article>
  );
}
