"use client";

import type { FormEvent } from "react";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/lib/profile";

export function SubscribeForm() {
  function requestSubscription(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email")).trim();
    const subject = encodeURIComponent("Portfolio updates");
    const body = encodeURIComponent(`Hi Adil, please send portfolio updates to ${email}.`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form className="subscribe-form" onSubmit={requestSubscription}>
      <label className="sr-only" htmlFor="subscribe-email">Email address</label>
      <input
        id="subscribe-email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="Enter your email"
        aria-describedby="subscribe-help"
        required
      />
      <button className={buttonVariants()} type="submit">Subscribe</button>
    </form>
  );
}
