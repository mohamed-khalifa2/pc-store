"use client";

import { useState } from "react";

import { Input } from "@/components/ui/Input";
import { LoadingButton } from "@/components/ui/LoadingButton";

export function NewsletterForm() {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setMessage(null);
    await new Promise((resolve) => setTimeout(resolve, 400));
    setPending(false);
    setMessage("Thanks — you’re on the list.");
    event.currentTarget.reset();
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Input
          type="email"
          name="email"
          aria-label="Email address"
          placeholder="you@example.com"
          autoComplete="email"
          required
          className="sm:flex-1"
        />
        <LoadingButton
          type="submit"
          className="min-w-32 sm:shrink-0"
          loading={pending}
          loadingText="Subscribing"
        >
          Subscribe
        </LoadingButton>
      </div>
      <p aria-live="polite" className="text-surface-400 min-h-5 text-sm">
        {message}
      </p>
    </form>
  );
}
