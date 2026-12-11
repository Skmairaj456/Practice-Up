/**
 * What Practice Up does. Describe only these; don't add features here
 * that the product doesn't have.
 */

export type Feature = {
  id: string;
  title: string;
  /** One or two sentences for the home page. */
  summary: string;
  /** Longer copy for the features page. */
  body: string[];
  points: string[];
  /** Real screenshot slot in /public/screenshots/, if this feature has one. */
  screenshot?: { file: string; caption: string };
};

export const features: Feature[] = [
  {
    id: "whatsapp-booking",
    title: "Booking on WhatsApp",
    summary:
      "Patients message your clinic's WhatsApp number to book, reschedule or cancel. They pick the doctor, the session and a free time.",
    body: [
      "Your patients already use WhatsApp. They message your clinic's number, and a few taps later they have a confirmed slot with the doctor they wanted.",
      "It keeps working after you close. A patient who messages at 11 PM gets a booking at 11 PM, not a missed call the next morning. Evening clinics that run past midnight work too.",
    ],
    points: [
      "No app to install. Just WhatsApp.",
      "Patients choose the doctor, the session and a free time.",
      "Rescheduling and cancelling work the same way, so the slot frees up for someone else.",
      "Works at any hour, including sessions that run past midnight.",
    ],
  },
  {
    id: "front-desk",
    title: "Front desk",
    summary:
      "Today's queue for each doctor on one screen. Check patients in, add walk-ins, put someone on hold, mark no-shows.",
    body: [
      "Your receptionist starts the day with every booking already in place, one queue per doctor. WhatsApp bookings and walk-ins sit in the same list.",
      "When a patient arrives, check them in. If they step out, put them on hold. If they don't come, mark a no-show. Everyone at the desk sees the same thing.",
    ],
    points: [
      "One queue per doctor for today.",
      "Check-in, walk-ins, holds and no-shows.",
      "WhatsApp bookings appear on their own. Nothing to copy into a register.",
    ],
    screenshot: {
      file: "front-desk-queue.png",
      caption: "The front desk: today's queue for each doctor",
    },
  },
  {
    id: "doctor",
    title: "Doctor's workspace",
    summary:
      "The patient's history, your consultation notes and a structured clinical assessment, with a follow-up date set before they leave.",
    body: [
      "Open the patient and their past visits are there, before they sit down. Write your consultation notes and fill in a structured clinical assessment, so your records read the same way from one visit to the next.",
      "Set the follow-up date before the patient leaves. It shows up later on the clinic dashboard as a follow-up due.",
    ],
    points: [
      "Patient history from earlier visits.",
      "Consultation notes and a structured clinical assessment.",
      "Follow-up dates that the clinic can act on.",
    ],
    screenshot: {
      file: "doctor-workspace.png",
      caption: "The doctor's workspace: history, notes and follow-up",
    },
  },
  {
    id: "dashboard",
    title: "Clinic dashboard",
    summary:
      "Appointments, visits, no-shows, cancellations, new patients and WhatsApp bookings for 7, 30 or 90 days, each compared with the period before.",
    body: [
      "The numbers an owner asks about at the end of the week, without counting pages in a register.",
    ],
    points: [
      "Appointments, completed visits, no-shows, cancellations, new patients and WhatsApp bookings.",
      "Last 7, 30 or 90 days, each compared with the previous period.",
      "Busiest days and hours, numbers for each doctor, follow-ups due and recent no-shows.",
    ],
    screenshot: {
      file: "dashboard.png",
      caption: "The clinic dashboard, shown with sample data for a made-up clinic",
    },
  },
  {
    id: "reception",
    title: "A person when it's needed",
    summary:
      "If a patient types “reception”, the chat goes to your front desk and a person replies.",
    body: [
      "Some questions need a person. A patient can type “reception” at any point, and your staff take over the conversation.",
    ],
    points: ["Patients type “reception” to reach your staff."],
  },
  {
    id: "your-name",
    title: "Your clinic's name, not ours",
    summary:
      "Patients see your clinic's name on WhatsApp: “Sunrise Family Clinic, powered by Practice Up”.",
    body: [
      "Patients are talking to your clinic, so that's the name they see. Each clinic's WhatsApp shows its own name, with “powered by Practice Up” underneath.",
    ],
    points: ["Your clinic's name on every chat."],
  },
  {
    id: "data",
    title: "Data kept in India",
    summary:
      "Stored in India, in the Mumbai region. Each clinic's data is kept separate from every other clinic's.",
    body: [
      "Patient data is stored in India, in the Mumbai region. Each clinic's data is kept apart from every other clinic's. We use it only to run appointments and your clinic, and we don't sell it.",
    ],
    points: ["Hosted in India (Mumbai region).", "Each clinic's data kept separate.", "Never sold."],
  },
];
