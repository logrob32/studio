"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ALL_ADS } from "@/lib/ads";
import type { Ad } from "@/types";
import { getImageById } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/icons";

export default function AdGalleryPage() {
  const [selectedAdIds, setSelectedAdIds] = useState<Set<string>>(new Set());
  const router = useRouter();

  const handleToggleSelection = (adId: string) => {
    setSelectedAdIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(adId)) {
        newSet.delete(adId);
      } else {
        newSet.add(adId);
      }
      return newSet;
    });
  };

  const handlePreview = () => {
    if (selectedAdIds.size > 0) {
      const ids = Array.from(selectedAdIds).join(",");
      router.push(`/preview?ids=${ids}`);
    }
  };
  
  const sortedAds = useMemo(() => {
    return [...ALL_ADS].sort((a, b) => {
        const aIsSelected = selectedAdIds.has(a.id);
        const bIsSelected = selectedAdIds.has(b.id);
        if (aIsSelected && !bIsSelected) return -1;
        if (!aIsSelected && bIsSelected) return 1;
        return 0;
    });
  }, [selectedAdIds]);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="py-6 px-4 md:px-8 border-b border-border/60">
        <div className="flex items-center gap-4">
          <Logo className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Ad Creative Gallery
          </h1>
        </div>
        <p className="text-muted-foreground mt-1">Select creatives to start a presentation.</p>
      </header>

      <main className="flex-grow p-4 md:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedAds.map((ad) => (
            <AdCard
              key={ad.id}
              ad={ad}
              isSelected={selectedAdIds.has(ad.id)}
              onToggleSelection={() => handleToggleSelection(ad.id)}
            />
          ))}
        </div>
      </main>

      {selectedAdIds.size > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-transform duration-300 ease-in-out animate-in fade-in slide-in-from-bottom-4">
          <Button
            size="lg"
            onClick={handlePreview}
            className="shadow-2xl"
          >
            Preview Selected ({selectedAdIds.size}) <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}

function AdCard({
  ad,
  isSelected,
  onToggleSelection,
}: {
  ad: Ad;
  isSelected: boolean;
  onToggleSelection: () => void;
}) {
  const adImage = getImageById(ad.imageId);

  return (
    <Card
      className={`overflow-hidden transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1 ${isSelected ? "ring-2 ring-primary shadow-2xl" : "shadow-md"}`}
      onClick={onToggleSelection}
    >
      <CardContent className="p-0 relative cursor-pointer">
        <div className="absolute top-3 right-3 z-10">
           <Checkbox
            checked={isSelected}
            className="h-6 w-6 bg-white/50 backdrop-blur-sm"
          />
        </div>
        {adImage && (
          <Image
            src={adImage.imageUrl}
            alt={adImage.description}
            width={600}
            height={600}
            className="aspect-square object-cover w-full"
            data-ai-hint={adImage.imageHint}
          />
        )}
        <div className="p-4 bg-card">
          <h3 className="font-semibold text-lg truncate" title={ad.headline}>
            {ad.headline}
          </h3>
          <p className="text-muted-foreground text-sm mt-1 line-clamp-2">
            {ad.body}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
