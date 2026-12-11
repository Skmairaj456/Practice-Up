/**
 * The clinic dashboard. Only what the dashboard really shows.
 */

/** Questions a clinic owner asks, each answered in one line. */
export const ownerQuestions = [
  {
    q: "How many patients did we see this month?",
    a: "Completed visits for the last 30 days, next to the 30 days before.",
  },
  {
    q: "Which evenings are we overbooked?",
    a: "A weekday-by-hour heatmap shows exactly when the clinic is busiest.",
  },
  {
    q: "Who missed their appointment yesterday?",
    a: "Every no-show from the last 7 days, listed for the front desk to call back.",
  },
  {
    q: "Whose follow-up is due this week?",
    a: "Follow-ups due in the next 7 days, with a phone number you can tap to call.",
  },
  {
    q: "Is WhatsApp actually bringing in bookings?",
    a: "WhatsApp bookings are counted on their own, against the previous period.",
  },
  {
    q: "Which doctor has the most no-shows?",
    a: "Appointments, completed visits and no-show rate for each doctor.",
  },
];

/** What's on the dashboard, for the features page. */
export const dashboardParts = [
  {
    title: "The headline numbers",
    text: "Appointments, completed visits, no-shows, cancellations, new patients and bookings that came through WhatsApp. Pick the last 7, 30 or 90 days; each number is compared with the period before.",
  },
  {
    title: "Day by day",
    text: "A chart of each day's appointments by outcome: completed, no-show, cancelled, or not closed.",
  },
  {
    title: "Busiest days and hours",
    text: "A weekday-by-hour heatmap, so you can plan front-desk staff and doctors' timings around when patients actually come.",
  },
  {
    title: "Each doctor",
    text: "Appointments, completed visits and no-show rate for every doctor in the clinic.",
  },
  {
    title: "Follow-ups due",
    text: "Patients whose follow-up falls in the next 7 days, with tap-to-call phone numbers.",
  },
  {
    title: "No-shows to call back",
    text: "Patients who didn't turn up in the last 7 days, so the front desk can call and rebook them.",
  },
];
