"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { doctorOptions, validateContact, type ContactInput, type FieldErrors } from "@/lib/contact";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const check = validateContact(values);
    if (!check.ok) {
      setErrors(check.errors);
      setStatus("error");
      setMessage("Please check the highlighted fields.");
      const first = Object.keys(check.errors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setStatus("sending");
    setMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: FieldErrors;
      };
      if (res.ok && json.ok) {
        setStatus("sent");
        form.reset();
        requestAnimationFrame(() => statusRef.current?.focus());
        return;
      }
      setErrors(json.errors ?? {});
      setStatus("error");
      setMessage(json.error ?? "Something went wrong. Please try again.");
    } catch {
      setStatus("error");
      setMessage("Couldn't reach the server. Check your connection and try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className={styles.success} role="status" tabIndex={-1} ref={statusRef}>
        <h2>Thank you. We&apos;ve got your request.</h2>
        <p>We&apos;ll get back to you soon to set up a demo.</p>
        <button type="button" className="btn btn-quiet" onClick={() => setStatus("idle")}>
          Send another request
        </button>
      </div>
    );
  }

  const field = (
    name: keyof ContactInput,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div className={styles.field}>
      <label htmlFor={name}>
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        {...props}
      />
      {errors[name] && (
        <p id={`${name}-error`} className={styles.error}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className={styles.form}>
      <p className={styles.note}>
        Fields marked <span aria-hidden="true">*</span>
        <span className="visually-hidden">with an asterisk</span> are required. Please don&apos;t
        include any patient or medical information.
      </p>

      <div className={styles.row}>
        {field("name", "Your name", { required: true, autoComplete: "name", maxLength: 100 })}
        {field("clinic", "Clinic name", {
          required: true,
          autoComplete: "organization",
          maxLength: 150,
        })}
      </div>

      <div className={styles.row}>
        {field("city", "City", { required: true, autoComplete: "address-level2", maxLength: 80 })}
        <div className={styles.field}>
          <label htmlFor="doctors">
            Number of doctors<span aria-hidden="true"> *</span>
          </label>
          <select
            id="doctors"
            name="doctors"
            required
            defaultValue=""
            aria-invalid={errors.doctors ? true : undefined}
            aria-describedby={errors.doctors ? "doctors-error" : undefined}
          >
            <option value="" disabled>
              Choose…
            </option>
            {doctorOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {errors.doctors && (
            <p id="doctors-error" className={styles.error}>
              {errors.doctors}
            </p>
          )}
        </div>
      </div>

      <div className={styles.row}>
        {field("phone", "Phone", {
          required: true,
          type: "tel",
          autoComplete: "tel",
          inputMode: "tel",
          maxLength: 20,
          placeholder: "98765 43210",
        })}
        {field("email", "Email", {
          required: true,
          type: "email",
          autoComplete: "email",
          maxLength: 254,
        })}
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Message (optional)</label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={2000}
          placeholder="For example: two doctors, morning and evening sessions, about 60 patients a day."
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" className={styles.error}>
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people and screen readers; bots tend to fill it. */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div aria-live="polite" className={styles.formError}>
        {status === "error" && message && <p role="alert">{message}</p>}
      </div>

      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a demo"}
      </button>

      <p className={styles.small}>
        We use these details only to reply to you. See our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>
    </form>
  );
}
