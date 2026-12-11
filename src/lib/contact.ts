/** Shared by the contact form (client) and the /api/contact route handler (server). */

export const doctorOptions = ["1", "2–3", "4–10", "More than 10"] as const;

export type ContactInput = {
  name: string;
  clinic: string;
  city: string;
  phone: string;
  email: string;
  doctors: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

const limits: Record<keyof ContactInput, number> = {
  name: 100,
  clinic: 150,
  city: 80,
  phone: 20,
  email: 254,
  doctors: 20,
  message: 2000,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Trims, length-limits and validates. Returns clean data or field errors. */
export function validateContact(raw: Record<string, unknown>):
  | { ok: true; data: ContactInput }
  | { ok: false; errors: FieldErrors } {
  const get = (k: keyof ContactInput) =>
    typeof raw[k] === "string" ? (raw[k] as string).trim() : "";

  const data: ContactInput = {
    name: get("name"),
    clinic: get("clinic"),
    city: get("city"),
    phone: get("phone"),
    email: get("email"),
    doctors: get("doctors"),
    message: get("message"),
  };

  const errors: FieldErrors = {};

  if (!data.name) errors.name = "Please enter your name.";
  if (!data.clinic) errors.clinic = "Please enter your clinic's name.";
  if (!data.city) errors.city = "Please enter your city.";

  const digits = data.phone.replace(/\D/g, "");
  if (!data.phone) errors.phone = "Please enter your phone number.";
  else if (!/^[\d\s+()-]+$/.test(data.phone) || digits.length < 10 || digits.length > 13)
    errors.phone = "Please enter a valid phone number, e.g. 98765 43210.";

  if (!data.email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(data.email)) errors.email = "Please enter a valid email address.";

  if (!data.doctors) errors.doctors = "Please choose the number of doctors.";
  else if (!(doctorOptions as readonly string[]).includes(data.doctors))
    errors.doctors = "Please choose one of the options.";

  for (const key of Object.keys(limits) as (keyof ContactInput)[]) {
    if (data[key].length > limits[key] && !errors[key]) {
      errors[key] = `Please keep this under ${limits[key]} characters.`;
    }
  }

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, data };
}
