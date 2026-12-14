"use client";

import { generateReactHelpers } from "@uploadthing/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import type { OurFileRouter } from "@/shared/api/uploadthing";
import { compressImageToWebP } from "@/shared/lib/compress-image";
import { ImageDropzone } from "@/shared/ui";

const { useUploadThing } = generateReactHelpers<OurFileRouter>();

export function RecipeImageUploader({
  valueUrl,
  onChange,
}: {
  valueUrl: string | null | undefined;
  onChange: (next: { url: string | null; key: string | null }) => void;
}) {
  const t = useTranslations("editor");
  const tCommon = useTranslations("common");
  const tErrors = useTranslations("errors");
  const [compressing, setCompressing] = useState(false);

  const { startUpload, isUploading } = useUploadThing("recipeImage", {
    onClientUploadComplete: (files) => {
      const first = files[0];
      if (first) {
        onChange({ url: first.ufsUrl, key: first.key });
      }
    },
    onUploadError: () => {
      toast.error(tErrors("uploadFailed"));
    },
  });

  const handleFile = async (file: File) => {
    setCompressing(true);
    try {
      const compressed = await compressImageToWebP(file);
      await startUpload([compressed]);
    } catch {
      toast.error(tErrors("uploadFailed"));
    } finally {
      setCompressing(false);
    }
  };

  return (
    <ImageDropzone
      prompt={t("uploadPhoto")}
      busyPrompt={t("uploadingPhoto")}
      busy={compressing || isUploading}
      previewUrl={valueUrl}
      previewAlt="Recipe cover"
      clearAriaLabel={tCommon("delete")}
      onFile={handleFile}
      onClear={() => onChange({ url: null, key: null })}
      onError={() => toast.error(tErrors("uploadFailed"))}
    />
  );
}
