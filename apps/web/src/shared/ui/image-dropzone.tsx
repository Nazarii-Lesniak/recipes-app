"use client";

import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import Image from "next/image";
import { type ChangeEvent, type DragEvent, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { extractImageFileFromDataTransfer } from "@/shared/lib/drop-image";
import { Button } from "./button";

export interface ImageDropzoneProps {
  id?: string;
  accept?: string;
  prompt: string;
  busyPrompt?: string;
  busy?: boolean;
  disabled?: boolean;
  previewUrl?: string | null;
  previewAlt?: string;
  clearAriaLabel?: string;
  className?: string;
  onFile: (file: File) => void | Promise<void>;
  onClear?: () => void;
  onError?: (error: unknown) => void;
}

export function ImageDropzone({
  id,
  accept = "image/jpeg,image/png,image/webp,image/avif",
  prompt,
  busyPrompt,
  busy = false,
  disabled = false,
  previewUrl,
  previewAlt = "Uploaded image",
  clearAriaLabel = "Remove",
  className,
  onFile,
  onClear,
  onError,
}: ImageDropzoneProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const resetInput = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const processFile = async (file: File) => {
    try {
      await onFile(file);
    } catch (error) {
      onError?.(error);
    } finally {
      resetInput();
    }
  };

  const handleInputChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  const handleDragOver = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!disabled && !busy && !isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) {
      return;
    }
    setIsDragging(false);
  };

  const handleDrop = async (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (disabled || busy) return;

    try {
      const file = await extractImageFileFromDataTransfer(event.dataTransfer);
      if (!file) return;
      await onFile(file);
    } catch (error) {
      onError?.(error);
    } finally {
      resetInput();
    }
  };

  const handleClear = () => {
    resetInput();
    onClear?.();
  };

  return (
    <div className={cn("space-y-2.5", className)}>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept={accept}
        className="hidden"
        onChange={handleInputChange}
      />

      {previewUrl ? (
        <div className="relative aspect-[16/9] max-w-md overflow-hidden rounded-lg border border-border bg-muted">
          <Image
            src={previewUrl}
            alt={previewAlt}
            fill
            unoptimized={previewUrl.startsWith("data:")}
            className="object-cover"
          />
          {onClear && (
            <Button
              type="button"
              size="icon"
              variant="destructive"
              className="absolute top-2 right-2 h-8 w-8"
              onClick={handleClear}
              aria-label={clearAriaLabel}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      ) : (
        <Button
          type="button"
          variant="outline"
          disabled={disabled || busy}
          onClick={() => inputRef.current?.click()}
          onDragEnter={handleDragOver}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "h-28 w-full max-w-md flex-col gap-2 border-dashed transition-colors",
            isDragging && "border-primary bg-primary/5",
          )}
        >
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
          <span className="text-xs">{busy && busyPrompt ? busyPrompt : prompt}</span>
        </Button>
      )}
    </div>
  );
}
