"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_SUBJECTS } from "@/lib/constants";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations/contact";

const initial: ContactFormValues = {
  name: "",
  email: "",
  subject: CONTACT_SUBJECTS[0],
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initial);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = contactFormSchema.safeParse(values);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }

    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await res.json()) as { error?: string; message?: string };
      if (!res.ok) {
        toast.error(data.error ?? "Failed to send message");
        return;
      }
      toast.success(data.message ?? "Message sent successfully");
      setValues(initial);
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
        <Field label="Full Name" id="name">
          <Input
            id="name"
            placeholder="John Doe"
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            className="form-input-focus border-outline-variant bg-surface px-4 py-3 font-body-md transition-all duration-300"
          />
        </Field>
        <Field label="Email Address" id="email">
          <Input
            id="email"
            type="email"
            placeholder="john@company.com"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            className="form-input-focus border-outline-variant bg-surface px-4 py-3 font-body-md transition-all duration-300"
          />
        </Field>
      </div>
      <Field label="Subject" id="subject">
        <Select
          value={values.subject}
          onValueChange={(subject) =>
            setValues((v) => ({ ...v, subject: subject as ContactFormValues["subject"] }))
          }
        >
          <SelectTrigger className="form-input-focus w-full border-outline-variant bg-surface px-4 py-3 font-body-md">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {CONTACT_SUBJECTS.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>
      <Field label="Message" id="message">
        <Textarea
          id="message"
          rows={5}
          placeholder="How can we assist your growth?"
          value={values.message}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
          className="form-input-focus border-outline-variant bg-surface px-4 py-3 font-body-md transition-all duration-300"
        />
      </Field>
      <Button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-brand px-10 py-4 font-label-sm text-label-sm uppercase tracking-widest text-on-primary shadow-lg hover:brightness-110 md:w-auto"
      >
        {pending ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group flex flex-col gap-2">
      <Label
        htmlFor={id}
        className="font-label-sm text-label-sm uppercase text-on-surface-variant transition-colors group-focus-within:text-secondary"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}
