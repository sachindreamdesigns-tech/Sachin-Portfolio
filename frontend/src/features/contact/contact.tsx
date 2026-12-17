import { useState, type FocusEvent, type FormEvent, type ReactElement } from "react";
import { useMutation } from "@tanstack/react-query";
import { H2, Lead } from "@/components/heading";
import { HiBubble } from "@/components/hi-bubble";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/content/home";
import { contactPortrait } from "@/content/portraits";
import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";
import { block, wrap } from "@/lib/classes";
import { contactRequestSchema } from "@shared/schemas/contact";
import { sendContact } from "./send-contact";

const CHECKED = ["name", "email", "message"] as const;
type Checked = (typeof CHECKED)[number];
type Errors = Partial<Record<Checked, string>>;

const isChecked = (name: string): name is Checked => (CHECKED as readonly string[]).includes(name);
// The same rules the API applies, with a message for each field.
const check = (name: Checked, value: string) => {
  const r = contactRequestSchema.shape[name].safeParse(value);
  return r.success ? "" : (r.error.issues[0]?.message ?? "");
};

const TOPICS = ["A full-time role", ...services.map((s) => s.title)];
const errorText = "text-sm font-medium text-mark";

interface FieldProps {
  name: string;
  label: string;
  error?: string;
  wide?: boolean;
  children: (props: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactElement;
}

function Field({ name, label, error, wide, children }: FieldProps) {
  const id = `c-${name}`;
  return (
    <div className={cn("grid content-start gap-2", wide && "col-span-full")}>
      <Label htmlFor={id}>{label}</Label>
      {children({ id, name, "aria-invalid": !!error, "aria-describedby": error ? `${id}-err` : undefined })}
      {error && (
        <p className={errorText} id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const send = useMutation({ mutationFn: sendContact });

  const onBlur = (e: FocusEvent<HTMLFormElement>) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) || !isChecked(t.name)) return;
    const name = t.name;
    if (t.value || errors[name]) setErrors((x) => ({ ...x, [name]: check(name, t.value) }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "");
    if (get("company_website")) return;
    const found: Errors = Object.fromEntries(CHECKED.map((k) => [k, check(k, get(k))]));
    setErrors(found);
    const first = CHECKED.find((k) => found[k]);
    if (first) {
      const el = form.elements.namedItem(first);
      if (el instanceof HTMLElement) el.focus();
      return;
    }
    // The topic travels in the "company" field the contact API accepts; it lands in the subject line.
    send.mutate({ name: get("name"), email: get("email"), company: get("topic"), message: get("message") }, { onSuccess: () => form.reset() });
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className={block}>
      <div className={cn(wrap, "grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-16 to-860:grid-cols-1")}>
        <figure className="relative w-(--cw) justify-self-center to-860:[--cw:min(62vw,300px)]" data-appear>
          <img
            src={contactPortrait.src}
            width={contactPortrait.w}
            height={contactPortrait.h}
            alt={contactPortrait.alt}
            loading="lazy"
            className="aspect-[340/476] w-full rounded-card object-cover"
          />
          <HiBubble className="bottom-[calc(var(--cw)*-0.12)] left-[calc(var(--cw)*-0.12)]" />
        </figure>
        <div>
          <H2 id="contact-title" data-appear>
            Let's work together
          </H2>
          <Lead data-appear>Hiring for a product designer who can also build, or have a product that needs both? Tell me about it.</Lead>
          {send.isSuccess ? (
            <p role="status" className="mt-8 rounded-card bg-surface p-6 text-lg">
              Message sent. I'll reply to the email you gave, usually within a day.
            </p>
          ) : (
            <form onSubmit={submit} onBlur={onBlur} noValidate data-appear className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 to-520:grid-cols-1 print:hidden">
              <Field name="name" label="Name" error={errors.name}>
                {(p) => <Input {...p} autoComplete="name" placeholder="Your name" />}
              </Field>
              <Field name="email" label="Email" error={errors.email}>
                {(p) => <Input {...p} type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" />}
              </Field>
              <Field name="topic" label="What's it about?" wide>
                {(p) => (
                  <NativeSelect {...p} defaultValue="">
                    <option value="" disabled>
                      Select…
                    </option>
                    {TOPICS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </NativeSelect>
                )}
              </Field>
              <Field name="message" label="What can I help you with?" error={errors.message} wide>
                {(p) => <Textarea {...p} rows={5} placeholder="Hello, I'd like to talk about…" />}
              </Field>
              <input name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px]" />
              <div className="col-span-full flex flex-wrap items-center gap-4">
                <Button disabled={send.isPending}>{send.isPending ? "Sending…" : "Submit"}</Button>
                <p role="status" className={cn(errorText, "empty:hidden")}>
                  {send.isError && (
                    <>
                      The message didn't send. Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.
                    </>
                  )}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
