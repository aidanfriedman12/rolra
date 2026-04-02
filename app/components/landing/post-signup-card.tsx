"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check, Copy, Share2 } from "lucide-react";

export function PostSignupCard({
  email,
  referralToken,
}: {
  email: string;
  referralToken: string;
}) {
  const [copied, setCopied] = useState(false);
  const [shareResult, setShareResult] = useState<"idle" | "shared" | "copied">(
    "idle"
  );

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}?ref=${referralToken}`
      : `https://tryrolra.com?ref=${referralToken}`;

  function handleCopy() {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Rolra",
          text: "Practice any conversation. Show up ready. Join Rolra early access:",
          url: shareUrl,
        });
        setShareResult("shared");
        setTimeout(() => setShareResult("idle"), 2000);
      } catch (err) {
        // AbortError = user dismissed the share sheet — do nothing
        if (err instanceof Error && err.name !== "AbortError") {
          // Unexpected error: fall back to clipboard
          await navigator.clipboard.writeText(shareUrl);
          setShareResult("copied");
          setTimeout(() => setShareResult("idle"), 2000);
        }
      }
    } else {
      // No Web Share API — fall back to clipboard
      await navigator.clipboard.writeText(shareUrl);
      setShareResult("copied");
      setTimeout(() => setShareResult("idle"), 2000);
    }
  }

  const shareIcon =
    shareResult === "shared" || shareResult === "copied" ? (
      <Check className="h-4 w-4 mr-2" />
    ) : (
      <Share2 className="h-4 w-4 mr-2" />
    );

  const shareLabel =
    shareResult === "shared"
      ? "Shared!"
      : shareResult === "copied"
        ? "Copied!"
        : "Share";

  return (
    <div className="rounded-lg border border-primary/20 bg-card p-6 max-w-md mx-auto text-center">
      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
        <Check className="h-6 w-6 text-primary" />
      </div>
      <h3 className="text-xl font-semibold mb-2">You&apos;re on the list!</h3>
      <p className="text-muted-foreground text-sm mb-6">
        We&apos;ll send a confirmation to{" "}
        <span className="text-foreground font-medium">{email}</span>. Share
        Rolra with friends to move up the list.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button
          variant="outline"
          className="w-full sm:w-auto min-h-[44px]"
          onClick={handleCopy}
        >
          {copied ? (
            <Check className="h-4 w-4 mr-2" />
          ) : (
            <Copy className="h-4 w-4 mr-2" />
          )}
          {copied ? "Copied!" : "Copy Link"}
        </Button>
        <Button
          className="w-full sm:w-auto min-h-[44px]"
          onClick={handleShare}
        >
          {shareIcon}
          {shareLabel}
        </Button>
      </div>
    </div>
  );
}
