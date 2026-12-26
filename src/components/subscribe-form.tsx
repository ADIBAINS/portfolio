"use client";

import { useState, type FormEvent } from "react";
import { buttonVariants } from "@/components/ui/button";

import { profile } from "@/lib/profile";

export function SubscribeForm({ emailOnly }: { emailOnly: boolean }) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function requestSubscription(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    if (emailOnly) {
      const body = encodeURIComponent(`Hi Adil, please send portfolio updates to ${email}.`);
      setMessage("Send the draft in your email app to request updates.");
      window.location.href = `mailto:${profile.email}?subject=Portfolio%20updates&body=${body}`;
      return;
    }
    setMessage("");
    setPending(true);

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.status === 204) {
        form.reset();
        setMessage("You’re subscribed.");
      } else {
        const result = await response.json().catch(() => null);
        setMessage(typeof result?.error === "string" ? result.error : "Couldn’t subscribe. Try again shortly.");
      }
    } catch {
      setMessage("Couldn’t subscribe. Try again shortly.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="subscribe-form" method="post" onSubmit={requestSubscription}>
      <label className="sr-only" htmlFor="subscribe-email">Email address</label>
      <input
        id="subscribe-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Enter your email"
        aria-describedby="subscribe-help"
        maxLength={320}
        readOnly={pending}
        required
      />
      <button className={buttonVariants()} type="submit" disabled={pending}>
        {pending ? "Subscribing…" : "Subscribe"}
      </button>
      <p className="subscribe-status" role="status">{message}</p>
    </form>
  );
}
