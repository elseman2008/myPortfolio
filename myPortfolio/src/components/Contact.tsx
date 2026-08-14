import { useState } from "react";
import type { FormEvent } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send, Check, Loader2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { siteConfig } from "../data/config";
import { useToast } from "../contexts/ToastContext";

type Status = "idle" | "submitting" | "submitted";

const Contact = () => {
  const [status, setStatus] = useState<Status>("idle");
  const { addToast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email address";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    else if (formData.message.length < 10)
      newErrors.message = "Message should be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    setStatus("submitting");

    // Simulate API call
    setTimeout(() => {
      setStatus("submitted");
      addToast({
        message: "Message sent successfully! I'll get back to you soon.",
        type: "success",
      });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="07 · Contact"
          heading="Let's Build Something Together"
          align="center"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-ink-muted sm:text-base"
        >
          I&apos;m open to opportunities where I can contribute as a Backend
          Developer / Node.js Developer and continue growing my skills in
          backend engineering, cloud technologies, AI, and distributed
          systems.
        </motion.p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <motion.a
            href={`mailto:${siteConfig.email}`}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="btn-primary"
          >
            <Mail size={16} />
            Email Me
          </motion.a>
          <motion.a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="btn-secondary"
          >
            <Github size={16} />
            GitHub
          </motion.a>
          <motion.a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="btn-secondary"
          >
            <Linkedin size={16} />
            LinkedIn
          </motion.a>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="card mx-auto mt-14 max-w-xl space-y-5 p-6 sm:p-8"
        >
          <div>
            <label
              htmlFor="name"
              className="mb-2 block font-mono text-xs uppercase tracking-wider text-ink-faint"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              disabled={status === "submitting"}
              className="w-full rounded-lg border border-base-border bg-base-raised/60 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-signal-amber/60 focus:outline-none focus:ring-2 focus:ring-signal-amber/20 disabled:cursor-not-allowed"
            />
            {errors.name && (
              <p className="mt-1 font-mono text-xs text-ruby">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-mono text-xs uppercase tracking-wider text-ink-faint"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              disabled={status === "submitting"}
              className="w-full rounded-lg border border-base-border bg-base-raised/60 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-signal-amber/60 focus:outline-none focus:ring-2 focus:ring-signal-amber/20 disabled:cursor-not-allowed"
            />
            {errors.email && (
              <p className="mt-1 font-mono text-xs text-ruby">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block font-mono text-xs uppercase tracking-wider text-ink-faint"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Tell me about the opportunity..."
              value={formData.message}
              onChange={handleChange}
              disabled={status === "submitting"}
              className="w-full resize-none rounded-lg border border-base-border bg-base-raised/60 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-signal-amber/60 focus:outline-none focus:ring-2 focus:ring-signal-amber/20 disabled:cursor-not-allowed"
            />
            {errors.message && (
              <p className="mt-1 font-mono text-xs text-ruby">{errors.message}</p>
            )}
          </div>

          <motion.button
            type="submit"
            disabled={status === "submitting" || status === "submitted"}
            whileHover={{ scale: status === "submitting" || status === "submitted" ? 1 : 1.02 }}
            className="btn-primary w-full"
          >
            {status === "submitting" ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending...
              </>
            ) : status === "submitted" ? (
              <>
                <Check size={16} />
                Message Sent!
              </>
            ) : (
              <>
                Send Message
                <Send size={16} />
              </>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
