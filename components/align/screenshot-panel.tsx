import Image from "next/image";

export function ScreenshotPanel({
  imageDataUrl,
  alt = "Uploaded product design screenshot",
  className = "",
}: {
  imageDataUrl: string;
  alt?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-lg border border-border bg-surface p-3 ${className}`}
    >
      <Image
        src={imageDataUrl}
        alt={alt}
        width={1000}
        height={1000}
        unoptimized
        className="h-auto max-h-[70vh] w-auto max-w-full rounded object-contain"
      />
    </div>
  );
}
