"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
  SheetClose
} from "@/components/ui/sheet";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Send } from "lucide-react";

interface FeedbackSheetProps {
  children: React.ReactNode;
}

export function FeedbackSheet({ children }: FeedbackSheetProps) {
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = () => {
    toast({
      title: "✅ Feedback sent!",
      description: "Your notes have been sent to the #client-project-name channel.",
    });
    setIsOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Leave Feedback</SheetTitle>
          <SheetDescription>
            Your feedback will be sent directly to the team's Slack channel. You can @mention colleagues to notify them.
          </SheetDescription>
        </SheetHeader>
        <div className="py-8">
          <Textarea
            placeholder="Send feedback to the team..."
            rows={10}
          />
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
          <Button onClick={handleSubmit}>
            <Send className="mr-2 h-4 w-4" />
            Send to Slack
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
