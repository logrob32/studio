"use client";

import Image from "next/image";
import { cva, type VariantProps } from "class-variance-authority";
import type { Ad, AdFormat } from "@/types";
import { getImageById } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const adPreviewVariants = cva(
  "flex flex-col bg-white dark:bg-black shadow-lg rounded-lg overflow-hidden transition-all duration-300 ease-in-out",
  {
    variants: {
      format: {
        facebook: "w-[360px]",
        instagram: "w-[340px]",
        story: "w-[300px] aspect-[9/16] rounded-xl",
      },
    },
    defaultVariants: {
      format: "facebook",
    },
  }
);

interface AdPreviewProps extends VariantProps<typeof adPreviewVariants> {
  ad: Ad;
  onHeadlineChange: (value: string) => void;
  onBodyChange: (value: string) => void;
}

export function AdPreview({
  ad,
  format,
  onHeadlineChange,
  onBodyChange,
}: AdPreviewProps) {
  const adImage = getImageById(ad.imageId);

  const handleBlur = (
    e: React.FocusEvent<HTMLDivElement>,
    field: "headline" | "body"
  ) => {
    const value = e.currentTarget.textContent || "";
    if (field === "headline") {
      onHeadlineChange(value);
    } else {
      onBodyChange(value);
    }
  };

  if (format === "story") {
    return (
      <div className={cn(adPreviewVariants({ format }))}>
        <div className="relative w-full h-full">
          {adImage && (
            <Image
              src={adImage.imageUrl}
              alt={ad.headline}
              fill
              className="object-cover"
              data-ai-hint={adImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <Avatar className="h-10 w-10 border-2 border-white">
              <AvatarImage src="https://picsum.photos/seed/logo/40/40" />
              <AvatarFallback>AV</AvatarFallback>
            </Avatar>
            <p className="text-white font-semibold text-sm">AdVerse</p>
          </div>
          <div className="absolute bottom-6 left-4 right-4 text-white">
            <div
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => handleBlur(e, "headline")}
              className="font-bold text-2xl leading-tight outline-none focus:ring-2 focus:ring-white/50 focus:bg-black/20 p-1 rounded"
            >
              {ad.headline}
            </div>
            <div
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) => handleBlur(e, "body")}
              className="text-sm mt-2 opacity-90 outline-none focus:ring-2 focus:ring-white/50 focus:bg-black/20 p-1 rounded"
            >
              {ad.body}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card className={cn(adPreviewVariants({ format }))}>
      <CardContent className="p-0">
        <div className="p-3 flex items-center gap-3">
          <Avatar>
            <AvatarImage src="https://picsum.photos/seed/logo/40/40" />
            <AvatarFallback>AV</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-sm">AdVerse</p>
            <p className="text-xs text-muted-foreground">Sponsored</p>
          </div>
        </div>
        <div
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => handleBlur(e, "body")}
          className="px-3 pb-3 text-sm outline-none focus:bg-muted p-1 rounded"
        >
          {ad.body}
        </div>
        {adImage && (
          <Image
            src={adImage.imageUrl}
            alt={ad.headline}
            width={600}
            height={format === "instagram" ? 600 : 750}
            className={cn(
              "w-full object-cover",
              format === "instagram" && "aspect-square",
              format === "facebook" && "aspect-[4/5]"
            )}
            data-ai-hint={adImage.imageHint}
          />
        )}
        <div className="p-3">
          <p className="text-xs uppercase text-muted-foreground">adverse.io</p>
          <div
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => handleBlur(e, "headline")}
            className="font-semibold text-base mt-1 outline-none focus:bg-muted p-1 rounded"
          >
            {ad.headline}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
