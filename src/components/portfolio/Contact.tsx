import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CircleAlert, CircleCheck, LoaderCircle, Mail, MapPin, Phone, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactField } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";
import { profile } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";

type Errors = Partial<Record<ContactField, string>>;
const empty = { name: "", email: "", subject: "", message: "" };

const contactDetails = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: MapPin, label: "Location", value: profile.location, href: null },
] as const;

export function Contact() {
  const [values, setValues] = useState(empty);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const openedAt = useRef<number | null>(null);

  const send = useServerFn(submitContact);
  const mutation = useMutation({
    mutationFn: async (input: Parameters<typeof send>[0]) => {
      const result = await send(input);
      if (!result.ok) throw new Error("not saved");
      return result;
    },
    onSuccess: () => {
      setValues(empty);
      openedAt.current = null;
    },
  });

  const setField = (field: ContactField, value: string) => {
    if (openedAt.current === null) openedAt.current = Date.now();
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[field];
        return next;
      });
    }
    if (mutation.isSuccess || mutation.isError) mutation.reset();
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const elapsedMs = openedAt.current === null ? 0 : Date.now() - openedAt.current;
    const parsed = contactSchema.safeParse({ ...values, trap, elapsedMs });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" || key === "email" || key === "subject" || key === "message") &&
          !next[key]
        ) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  const field = (
    name: ContactField,
    label: string,
    props: { type?: string; autoComplete?: string; placeholder: string },
  ) => (
    <div className="grid gap-2">
      <Label htmlFor={`contact-${name}`} className="text-sm text-foreground">
        {label}
      </Label>
      <Input
        id={`contact-${name}`}
        name={name}
        type={props.type ?? "text"}
        autoComplete={props.autoComplete ?? "off"}
        placeholder={props.placeholder}
        value={values[name]}
        onChange={(e) => setField(name, e.target.value)}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
        className="h-12 border-border bg-background/60 aria-invalid:border-primary"
      />
      {errors[name] ? (
        <p id={`contact-${name}-error`} role="alert" className="text-sm text-primary">
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-20 sm:py-28">
      <div
        aria-hidden
        className="animate-ambient absolute -bottom-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-flame">
            <span className="h-px w-10 bg-(image:--gradient-primary)" aria-hidden />
            LET&apos;S CONNECT
          </p>
          <h2 id="contact-title" className="text-4xl font-bold leading-tight text-foreground sm:text-5xl">
            GOOD IDEAS DESERVE TO BE BUILT.{" "}
            <span className="text-gradient">LET&apos;S MAKE ONE HAPPEN.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            Open to software engineering opportunities, collaborations and conversations around
            technology, AI and innovation. Have an interesting challenge? I&apos;d love to hear
            about it.
          </p>

          <ul className="mt-10 grid gap-4">
            {contactDetails.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-border bg-card text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="block truncate text-lg font-medium text-foreground transition-colors hover:text-flame"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="truncate text-lg font-medium text-foreground">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={onSubmit} noValidate className="glass-card grid gap-5 p-6 sm:p-8" aria-label="Contact form">
            <div className="grid gap-5 sm:grid-cols-2">
              {field("name", "Full Name", { autoComplete: "name", placeholder: "Your name" })}
              {field("email", "Email Address", {
                type: "email",
                autoComplete: "email",
                placeholder: "you@example.com",
              })}
            </div>
            {field("subject", "Subject", { placeholder: "What is this about?" })}
            <div className="grid gap-2">
              <Label htmlFor="contact-message" className="text-sm text-foreground">
                Message
              </Label>
              <Textarea
                id="contact-message"
                name="message"
                rows={6}
                placeholder="Tell me about your idea…"
                value={values.message}
                onChange={(e) => setField("message", e.target.value)}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className="resize-y border-border bg-background/60 aria-invalid:border-primary"
              />
              {errors.message ? (
                <p id="contact-message-error" role="alert" className="text-sm text-primary">
                  {errors.message}
                </p>
              ) : null}
            </div>

            {/* Spam trap: hidden from people, tempting for bots. */}
            <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden>
              <label>
                Company
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />
              </label>
            </div>

            <Button type="submit" variant="glow" size="xl" disabled={mutation.isPending} className="w-full sm:w-fit">
              {mutation.isPending ? (
                <>
                  <LoaderCircle className="animate-spin" /> Sending…
                </>
              ) : (
                <>
                  <Send /> START A CONVERSATION
                </>
              )}
            </Button>

            <div aria-live="polite">
              {mutation.isSuccess ? (
                <p className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2 rounded-xl border border-flame/40 bg-flame/10 p-4 text-sm text-foreground">
                  <CircleCheck className="mt-0.5 size-4 text-flame" aria-hidden />
                  Thank you — your message has been received.
                </p>
              ) : null}
              {mutation.isError ? (
                <p role="alert" className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-2 rounded-xl border border-primary/50 bg-primary/10 p-4 text-sm text-foreground">
                  <CircleAlert className="mt-0.5 size-4 text-primary" aria-hidden />
                  <span>
                    Your message could not be sent. Please try again, or email{" "}
                    <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
                      {profile.email}
                    </a>
                    .
                  </span>
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
