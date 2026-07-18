"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ImageUp, RefreshCw, X, AlertCircle } from "lucide-react";
import { ACCEPTED_IMAGE_TYPES, fileToDataUrl, validateImageFile } from "@/lib/image-utils";

type UploadDropzoneProps = {
  imageDataUrl?: string;
  imageName?: string;
  onChange: (dataUrl: string, name: string) => void;
  onRemove: () => void;
};

export function UploadDropzone({ imageDataUrl, imageName, onChange, onRemove }: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    async (file: File) => {
      const result = validateImageFile(file);
      if (!result.valid) {
        setError(result.error);
        return;
      }
      setError(null);
      try {
        const dataUrl = await fileToDataUrl(file);
        onChange(dataUrl, file.name);
      } catch {
        setError("Could not read that file. Please try a different image.");
      }
    },
    [onChange]
  );

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDraggingOver(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void handleFile(file);
  }

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) void handleFile(file);
    event.target.value = "";
  }

  if (imageDataUrl) {
    return (
      <div className="flex flex-col gap-3">
        <div className="relative flex max-h-96 w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-surface p-2">
          <Image
            src={imageDataUrl}
            alt="Preview of the uploaded product design screenshot"
            width={800}
            height={600}
            unoptimized
            className="h-auto max-h-96 w-auto max-w-full rounded object-contain"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="min-w-0 flex-1 truncate text-xs text-ink-muted">{imageName}</span>
          <div className="flex shrink-0 flex-wrap gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md border border-border-strong px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Replace image
            </button>
            <button
              type="button"
              onClick={onRemove}
              className="inline-flex items-center gap-1.5 rounded-md border border-border-strong px-3 py-1.5 text-xs font-medium text-ink hover:bg-surface"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Remove
            </button>
          </div>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          onChange={handleInputChange}
          className="sr-only"
          aria-label="Replace uploaded design"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDraggingOver(true);
        }}
        onDragLeave={() => setIsDraggingOver(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed px-6 py-14 text-center transition-colors ${
          isDraggingOver ? "border-accent bg-accent-soft" : "border-border-strong bg-surface"
        }`}
      >
        <ImageUp className="h-8 w-8 text-ink-muted" aria-hidden="true" />
        <div>
          <p className="text-sm font-medium text-ink">Drag and drop your design here</p>
          <p className="mt-1 text-xs text-ink-muted">PNG, JPG, or WEBP — up to 8 MB</p>
        </div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="rounded-md border border-border-strong bg-paper px-4 py-2 text-sm font-medium text-ink hover:bg-surface"
        >
          Choose a file
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          onChange={handleInputChange}
          className="sr-only"
          aria-label="Upload a product design screenshot"
        />
      </div>
      {error && (
        <p role="alert" className="flex items-center gap-1.5 text-xs text-confirm">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
      <p className="text-xs text-ink-muted">
        Your design is processed for this analysis and is not stored by this demo.
      </p>
    </div>
  );
}
