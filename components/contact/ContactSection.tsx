"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Github, Linkedin, Send, Twitter } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const SOCIALS = [
  { icon: Github, label: "GitHub", href: "https://github.com/manemonymus", color: "#fafafa" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/anujnair", color: "#0a66c2" },
  { icon: Mail, label: "Email", href: "mailto:nair@purdue.edu", color: "#ea4335" },
  { icon: Twitter, label: "Twitter", href: "https://twitter.com/manemonymus", color: "#1da1f2" },
];

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Placeholder — wire up to your preferred form service (Formspree, Resend, etc.)
    await new Promise((r) => setTimeout(r, 1200));
    setSending(false);
    setSent(true);
  };

  return (
    <section id="contact" ref={ref} className="section">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-4xl font-bold" style={{ fontFamily: "Archivo, sans-serif" }}>
            Contact
          </h2>
          <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, #27272a, transparent)" }} />
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3
              className="text-2xl font-bold mb-4"
              style={{ fontFamily: "Archivo, sans-serif" }}
            >
              Let&apos;s build something together.
            </h3>
            <p className="text-base leading-relaxed mb-8" style={{ color: "#71717a" }}>
              Whether you&apos;re a recruiter, a fellow developer, or just someone who liked
              the site — I&apos;m always happy to chat. Reach out via the form or any of the
              links below.
            </p>

            <div className="flex flex-wrap gap-3">
              {SOCIALS.map(({ icon: Icon, label, href, color }) => (
                <MagneticButton key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-hover
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass text-sm font-medium transition-all"
                    style={{ color }}
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </a>
                </MagneticButton>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            {sent ? (
              <motion.div
                className="glass rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "Archivo, sans-serif" }}>
                  Message sent!
                </h3>
                <p className="text-sm" style={{ color: "#71717a" }}>
                  I&apos;ll get back to you soon.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
                {[
                  { label: "Name", key: "name", type: "text", placeholder: "Your name" },
                  { label: "Email", key: "email", type: "email", placeholder: "you@example.com" },
                ].map(({ label, key, type, placeholder }) => (
                  <div key={key}>
                    <label
                      className="block text-xs font-mono mb-1.5"
                      style={{ color: "#3f3f46" }}
                      htmlFor={key}
                    >
                      {label}
                    </label>
                    <input
                      id={key}
                      type={type}
                      required
                      placeholder={placeholder}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                      data-hover
                      className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all font-mono"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid #27272a",
                        color: "#fafafa",
                      }}
                      onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                      onBlur={(e) => (e.target.style.borderColor = "#27272a")}
                    />
                  </div>
                ))}
                <div>
                  <label
                    className="block text-xs font-mono mb-1.5"
                    style={{ color: "#3f3f46" }}
                    htmlFor="message"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="What's on your mind?"
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    data-hover
                    className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all font-mono resize-none"
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid #27272a",
                      color: "#fafafa",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
                    onBlur={(e) => (e.target.style.borderColor = "#27272a")}
                  />
                </div>
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    disabled={sending}
                    data-hover
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm transition-all disabled:opacity-50"
                    style={{
                      background: "#2563eb",
                      color: "#fff",
                      boxShadow: "0 0 20px rgba(37,99,235,0.4)",
                    }}
                  >
                    {sending ? (
                      <span className="animate-pulse">Sending...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </MagneticButton>
              </form>
            )}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
