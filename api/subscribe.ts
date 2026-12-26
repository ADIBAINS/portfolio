export default {
  async fetch(request: Request) {
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed." }, { status: 405, headers: { Allow: "POST" } });
    }

    const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
    if (contentType !== "application/json") {
      return Response.json({ error: "Expected JSON." }, { status: 415 });
    }

    const body: unknown = await request.json().catch(() => null);
    const value = body && typeof body === "object" && "email" in body ? body.email : null;
    const email = typeof value === "string" ? value.trim() : "";
    if (email.length > 320 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Enter a valid email address." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const segmentId = process.env.RESEND_SEGMENT_ID;
    if (!apiKey || !segmentId) {
      return Response.json({ error: "Signups are temporarily unavailable." }, { status: 503 });
    }

    try {
      const response = await fetch("https://api.resend.com/contacts", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "User-Agent": "adil-bains-portfolio/1.0",
        },
        body: JSON.stringify({ email, segments: [{ id: segmentId }] }),
        signal: AbortSignal.timeout(8000),
      });

      if (response.ok) return new Response(null, { status: 204 });
      if (response.status === 429) {
        return Response.json({ error: "Too many requests. Try again shortly." }, { status: 429 });
      }
      console.error("Resend contact creation failed with status", response.status);
    } catch {
      console.error("Could not reach Resend for contact creation.");
    }

    return Response.json({ error: "Couldn’t subscribe. Try again shortly." }, { status: 502 });
  },
};
