/// <reference types="node" />
import { createServerFn } from "@tanstack/react-start";

// Where contact-form messages are delivered.
// NOTE: with Resend's free test sender, this must be the same address
// you used to sign up for your Resend account.
const TO_EMAIL = "lumlelyedit@gmail.com";
const FROM = "Portfolio Contact <onboarding@resend.dev>";

export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // hidden honeypot field - real visitors leave it empty
};

const oneLine = (value: unknown, max: number) =>
  String(value ?? "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, max);

function validate(input: unknown): ContactInput {
  const d = (input ?? {}) as Record<string, unknown>;
  const name = oneLine(d.name, 100);
  const email = oneLine(d.email, 200);
  const subject = oneLine(d.subject, 150);
  const message = String(d.message ?? "").trim().slice(0, 3000);
  const website = String(d.website ?? "");

  if (!name || !subject || !message) {
    throw new Error("Please fill in all fields.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Please enter a valid email address.");
  }
  return { name, email, subject, message, website };
}

export const sendContactMessage = createServerFn({ method: "POST" })
  .validator(validate)
  .handler(async ({ data }) => {
    // Spam bots fill the hidden field. Pretend it worked and drop the message.
    if (data.website) return { ok: true };

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not set on the Worker.");
      throw new Error("Email service is not configured.");
    }

    let res: Response;
    try {
      res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: FROM,
          to: [TO_EMAIL],
          reply_to: data.email, // hitting "Reply" in Gmail goes to the visitor
          subject: `[Portfolio] ${data.subject}`,
          text: [
            "New message from your portfolio contact form",
            "",
            `Name: ${data.name}`,
            `Email: ${data.email}`,
            `Subject: ${data.subject}`,
            "",
            data.message,
          ].join("\n"),
        }),
      });
    } catch (err) {
      console.error("Could not reach Resend:", err);
      throw new Error("Could not send your message.");
    }

    if (!res.ok) {
      console.error("Resend rejected the email:", res.status, await res.text());
      throw new Error("Could not send your message.");
    }
    return { ok: true };
  });