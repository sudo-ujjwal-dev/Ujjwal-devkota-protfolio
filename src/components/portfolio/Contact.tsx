import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Instagram, Facebook, Send, Check, AlertCircle, Loader2 } from "lucide-react";
import { Section } from "./Section";
import { sendContactMessage } from "@/lib/send-contact";

const CONTACT_EMAIL = "lumlelyujjwal@gmail.com";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState<{ name: string; email: string } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Bring the confirmation (or the error) into view so it can't be missed.
  useEffect(() => {
    if (status === "sent" || status === "error") {
      cardRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [status]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // never let the browser reload the page
    if (status === "sending") return;

    // Read the fields BEFORE they get disabled while sending.
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "");
    const email = String(fd.get("email") ?? "");

    setStatus("sending");
    try {
      await sendContactMessage({
        data: {
          name,
          email,
          subject: String(fd.get("subject") ?? ""),
          message: String(fd.get("message") ?? ""),
          website: String(fd.get("website") ?? ""),
        },
      });
      setSentTo({ name, email });
      setStatus("sent");
    } catch {
      setStatus("error"); // keep what the visitor typed so they can retry
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together"
      subtitle="Have an idea, a role, or just want to say hi? My inbox is open."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="glass flex flex-col justify-between rounded-3xl p-8"
        >
          <div>
            <h3 className="text-xl font-semibold">Get in touch</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              I usually reply within a day. For quick questions, email works best.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                { icon: Mail, label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
                { icon: Github, label: "github.com/sudo-ujjwal-dev", href: "https://github.com/sudo-ujjwal-dev" },
                { icon: Facebook, label: "facebook.com/ujjwal.devkota.1804", href: "https://www.facebook.com/ujjwal.devkota.1804" },
                { icon: Instagram, label: "instagram.com/ujjwaldevkota01", href: "https://www.instagram.com/ujjwaldevkota01/" },
              ].map((it) => (
                <li key={it.label}>
                  <a
                    href={it.href}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition-colors hover:border-white/25"
                  >
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--gradient-primary)] text-white">
                      <it.icon size={16} />
                    </div>
                    <span className="text-sm text-foreground/90 group-hover:text-foreground">
                      {it.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="text-xs text-muted-foreground">Response time</div>
            <div className="mt-1 flex items-center gap-2 text-sm">
              <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Usually within 24 hours
            </div>
          </div>
        </motion.div>

        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="glass rounded-3xl p-8"
        >
          {status === "sent" ? (
            <div
              role="status"
              aria-live="polite"
              className="flex min-h-[24rem] flex-col items-center justify-center text-center"
            >
              <div className="grid h-16 w-16 place-items-center rounded-full bg-[var(--gradient-primary)] text-white shadow-[var(--shadow-glow)]">
                <Check size={28} />
              </div>
              <h3 className="mt-6 text-xl font-semibold">Message sent!</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Thanks{sentTo?.name ? `, ${sentTo.name.split(" ")[0]}` : ""}! I have received your
                message and will reply to {sentTo?.email} soon.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-xl border border-white/10 px-4 py-2 text-sm font-medium transition-colors hover:border-white/25 hover:bg-white/5"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} aria-busy={status === "sending"}>
              <fieldset disabled={status === "sending"} className="m-0 min-w-0 border-0 p-0">
                {/* Honeypot: hidden from people, bots tend to fill it in */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Name" id="name" placeholder="Jane Doe" />
                  <Field label="Email" id="email" type="email" placeholder="jane@company.com" />
                </div>
                <Field label="Subject" id="subject" placeholder="Let's work together" />
                <div className="mt-4">
                  <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-muted-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me a little about your project..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-[var(--brand-purple)] focus:bg-white/10"
                  />
                </div>

                {status === "error" && (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300"
                  >
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    <p>
                      <span className="font-medium">Your message could not be sent.</span> Please
                      try again, or email me directly at{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--gradient-primary)] px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.02] disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> {status === "error" ? "Try again" : "Send message"}
                    </>
                  )}
                </button>
              </fieldset>
            </form>
          )}
        </motion.div>
      </div>
    </Section>
  );
}

function Field({
  label, id, type = "text", placeholder,
}: { label: string; id: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-[var(--brand-purple)] focus:bg-white/10"
      />
    </div>
  );
}