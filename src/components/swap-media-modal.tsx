"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { getImageById } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

interface SwapMediaModalProps {
  children: React.ReactNode;
  images: string[];
  onSelect: (imageId: string) => void;
}

export function SwapMediaModal({
  children,
  images,
  onSelect,
}: SwapMediaModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (imageId: string) => {
    onSelect(imageId);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Swap Media</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4">
          {images.map((imageId) => {
            const image = getImageById(imageId);
            if (!image) return null;
            return (
              <div
                key={image.id}
                className="cursor-pointer rounded-lg overflow-hidden group relative"
                onClick={() => handleSelect(image.id)}
              >
                <Image
                  src={image.imageUrl}
                  alt={image.description}
                  width={200}
                  height={200}
                  className="w-full h-full object-cover aspect-square transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={image.imageHint}
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-semibold">Select</span>
                </div>
              </div>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
