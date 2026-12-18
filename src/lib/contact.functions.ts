import { createServerFn } from "@tanstack/react-start";

import { contactSchema, looksLikeSpam } from "./contact-schema";

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((d) => contactSchema.parse(d))
  .handler(async ({ data }) => {
    const { name, email, subject, message } = data;
    const id = crypto.randomUUID();

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({ id, name, email, subject, message });
    if (error) {
      console.error("contact submission insert failed", error.message);
      return { ok: false as const };
    }

    // Likely a bot: stored, not emailed.
    if (looksLikeSpam(data)) return { ok: true as const };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: "New portfolio contact message",
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));

    return { ok: true as const };
  });
