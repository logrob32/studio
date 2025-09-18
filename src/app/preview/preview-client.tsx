"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  Replace,
  Home,
} from "lucide-react";
import { ALL_ADS, SWAP_IMAGES } from "@/lib/ads";
import type { Ad, AdFormat } from "@/types";
import { AdPreview } from "@/components/ad-preview";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SwapMediaModal } from "@/components/swap-media-modal";
import { FeedbackSheet } from "@/components/feedback-sheet";
import { Logo } from "@/components/icons";

export default function PreviewClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const adIds = useMemo(
    () => searchParams.get("ids")?.split(",") || [],
    [searchParams]
  );
  
  const initialAds = useMemo(() => {
    return adIds.map(id => ALL_ADS.find(ad => ad.id === id)).filter(Boolean) as Ad[];
  }, [adIds]);

  const [ads, setAds] = useState<Ad[]>(initialAds);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [format, setFormat] = useState<AdFormat>("facebook");

  useEffect(() => {
    if (initialAds.length === 0) {
      router.replace('/');
    }
  }, [initialAds, router]);

  if (ads.length === 0) {
    return null;
  }

  const currentAd = ads[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % ads.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + ads.length) % ads.length);
  };

  const handleTextChange = (field: "headline" | "body", value: string) => {
    setAds((prevAds) => {
      const newAds = [...prevAds];
      newAds[currentIndex] = { ...newAds[currentIndex], [field]: value };
      return newAds;
    });
  };

  const handleMediaSwap = (newImageId: string) => {
    setAds((prevAds) => {
      const newAds = [...prevAds];
      newAds[currentIndex] = { ...newAds[currentIndex], imageId: newImageId };
      return newAds;
    });
  };

  return (
    <div className="flex flex-col h-screen bg-muted/30 dark:bg-muted/10 overflow-hidden">
      <header className="flex items-center justify-between p-3 border-b bg-background shadow-sm z-10">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-7 w-7 text-primary" />
          <h1 className="text-xl font-bold tracking-tight hidden sm:block">
            AdVerse Presentation
          </h1>
        </Link>
        <div className="absolute left-1/2 -translate-x-1/2">
            <Tabs value={format} onValueChange={(value) => setFormat(value as AdFormat)}>
                <TabsList>
                    <TabsTrigger value="facebook">Facebook Feed</TabsTrigger>
                    <TabsTrigger value="instagram">Instagram Feed</TabsTrigger>
                    <TabsTrigger value="story">Instagram Story</TabsTrigger>
                </TabsList>
            </Tabs>
        </div>
        <div className="flex items-center gap-2">
            <SwapMediaModal images={SWAP_IMAGES} onSelect={handleMediaSwap}>
                <Button variant="outline">
                    <Replace className="mr-2 h-4 w-4" />
                    Swap Media
                </Button>
            </SwapMediaModal>
            <FeedbackSheet>
                <Button variant="outline">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Comment
                </Button>
            </FeedbackSheet>
             <Button variant="ghost" size="icon" asChild>
                <Link href="/"><Home className="h-4 w-4"/></Link>
            </Button>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center relative p-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={handlePrev}
          className="absolute left-4 md:left-16 h-12 w-12 rounded-full"
          aria-label="Previous Ad"
        >
          <ChevronLeft className="h-8 w-8" />
        </Button>
        <AdPreview
          key={currentAd.id}
          ad={currentAd}
          format={format}
          onHeadlineChange={(value) => handleTextChange("headline", value)}
          onBodyChange={(value) => handleTextChange("body", value)}
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={handleNext}
          className="absolute right-4 md:right-16 h-12 w-12 rounded-full"
          aria-label="Next Ad"
        >
          <ChevronRight className="h-8 w-8" />
        </Button>
      </main>
      <footer className="flex items-center justify-center p-3 bg-background border-t">
        <span className="text-sm font-medium text-muted-foreground">
          Ad {currentIndex + 1} of {ads.length}
        </span>
      </footer>
    </div>
  );
}
