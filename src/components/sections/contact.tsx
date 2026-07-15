"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";
import { Check, Copy, Mail, Phone, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Section } from "@/components/ui/section";
import { SocialIcons } from "@/components/layout/social-icons";
import { profile } from "@/lib/data/profile";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { cn } from "@/lib/utils";

const initialState: ContactState = { ok: false, message: "" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-white transition-all hover:brightness-110 disabled:opacity-60"
    >
      {pending ? "Sending…" : "Send message"}
      <Send className="h-4 w-4" />
    </button>
  );
}

function CopyButton({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          toast.success(`${label} copied`);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          toast.error("Couldn't copy");
        }
      }}
      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent"
      aria-label={`Copy ${label}`}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </button>
  );
}

export function Contact() {
  const [state, formAction] = useActionState(submitContact, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const shown = useRef<string>("");

  useEffect(() => {
    if (!state.message || shown.current === state.message) return;
    shown.current = state.message;
    if (state.ok) {
      toast.success(state.message);
      formRef.current?.reset();
    } else if (state.message) {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      heading="Let's build something reliable"
      subheading="Have a project, a role, or a question? Send a message or reach out directly."
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <form
          ref={formRef}
          action={formAction}
          className="rounded-2xl border border-border bg-surface/40 p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Name"
              name="name"
              placeholder="Your name"
              error={state.errors?.name}
            />
            <Field
              label="Email"
              name="email"
              type="email"
              placeholder="you@example.com"
              error={state.errors?.email}
            />
          </div>
          <div className="mt-5">
            <Field
              label="Subject"
              name="subject"
              placeholder="What's this about?"
              error={state.errors?.subject}
            />
          </div>
          <div className="mt-5">
            <label className="mb-1.5 block text-sm font-medium text-fg">
              Message
            </label>
            <textarea
              name="message"
              rows={5}
              placeholder="Tell me a little about what you need…"
              className={cn(
                "w-full resize-none rounded-xl border bg-background/50 px-4 py-3 text-sm text-fg outline-none transition-colors placeholder:text-fg-muted/60 focus:border-accent",
                state.errors?.body ? "border-red-400" : "border-border"
              )}
            />
            {state.errors?.body && (
              <p className="mt-1 text-xs text-red-400">{state.errors.body}</p>
            )}
          </div>
          <div className="mt-6">
            <SubmitButton />
          </div>
        </form>

        <div className="flex flex-col gap-4">
          <a
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-border bg-surface/40 p-5 transition-colors hover:border-success"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-success/10 text-success">
              <FaWhatsapp className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-medium text-fg">WhatsApp</span>
              <span className="text-sm text-fg-muted">Chat directly</span>
            </span>
          </a>

          <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface/40 p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Mail className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-fg">Email</span>
              <a
                href={`mailto:${profile.email}`}
                className="block truncate text-sm text-fg-muted hover:text-accent"
              >
                {profile.email}
              </a>
            </span>
            <CopyButton label="Email" value={profile.email} />
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface/40 p-5">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Phone className="h-5 w-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-fg">Phone</span>
              <a
                href={`tel:${profile.phone}`}
                className="block truncate text-sm text-fg-muted hover:text-accent"
              >
                {profile.phone}
              </a>
            </span>
            <CopyButton label="Phone" value={profile.phone} />
          </div>

          <div className="rounded-2xl border border-border bg-surface/40 p-5">
            <p className="mb-3 text-sm font-medium text-fg">Find me online</p>
            <SocialIcons />
          </div>
        </div>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-fg">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className={cn(
          "w-full rounded-xl border bg-background/50 px-4 py-3 text-sm text-fg outline-none transition-colors placeholder:text-fg-muted/60 focus:border-accent",
          error ? "border-red-400" : "border-border"
        )}
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
