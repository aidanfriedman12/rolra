"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { joinWaitlist, type WaitlistResult } from "@/app/actions/waitlist";
import { PostSignupCard } from "./post-signup-card";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<WaitlistResult | null>(null);

  if (result?.status === "new") {
    return <PostSignupCard email={result.email} referralToken={result.referralToken} />;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const referralSource =
      typeof window !== "undefined"
        ? new URLSearchParams(window.location.search).get("ref") ?? undefined
        : undefined;

    startTransition(async () => {
      const res = await joinWaitlist({ email, referralSource });
      setResult(res);
    });
  }

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <Input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="h-12 bg-background"
          disabled={isPending}
        />
        <Button
          type="submit"
          size="lg"
          className="h-12 px-8 font-semibold"
          disabled={isPending}
        >
          {isPending ? "Joining..." : "Get Early Access"}
        </Button>
      </form>
      {result?.status === "error" && (
        <p className="text-destructive text-sm mt-2 text-center">{result.message}</p>
      )}
      {result?.status === "duplicate" && (
        <p className="text-muted-foreground text-sm mt-2 text-center">
          You&apos;re already on the waitlist!
        </p>
      )}
    </div>
  );
}
