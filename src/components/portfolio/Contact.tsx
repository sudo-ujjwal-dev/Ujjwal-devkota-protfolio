import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Instagram, Facebook, Send, Check, AlertCircle } from "lucide-react";
import { Section } from "./Section";
import { sendContactMessage } from "@/lib/send-contact";

const CONTACT_EMAIL = "lumlelyujjwal@gmail.com";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    if (status === "sending") return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    setStatus("sending");
    try {
      await sendContactMessage({
        data: {
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          subject: String(fd.get("subject") ?? ""),
          message: String(fd.get("message") ?? ""),
          website: String(fd.get("website") ?? ""),
        },
      });
      form.reset();
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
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

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="glass rounded-3xl p-8"
        >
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

          <button
            type="submit"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--gradient-primary)] px-5 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.02] disabled:opacity-70"
            disabled={status === "sending" || status === "sent"}
          >
            {status === "sent" ? (
              <>
                <Check size={16} /> Sent!
              </>
            ) : status === "sending" ? (
              <>
                <Send size={16} /> Sending...
              </>
            ) : (
              <>
                <Send size={16} /> Send message
              </>
            )}
          </button>

          {status === "sent" && (
            <p role="status" className="mt-3 text-sm text-emerald-400">
              Thanks! Your message is on its way. I will reply soon.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="mt-3 flex items-start gap-2 text-sm text-red-400">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              Sorry, your message could not be sent. Please try again, or email me directly at {CONTACT_EMAIL}.
            </p>
          )}
        </motion.form>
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