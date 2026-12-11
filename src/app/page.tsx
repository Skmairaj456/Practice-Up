import type { Metadata } from "next";
import Link from "next/link";
import Faq, { type FaqItem } from "@/components/Faq";
import OwnerQuestions from "@/components/OwnerQuestions";
import PhoneChat from "@/components/PhoneChat";
import Screenshot from "@/components/Screenshot";
import TalkToUs from "@/components/TalkToUs";
import { features } from "@/content/features";
import { phoneDigits, site } from "@/site.config";
import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const day = [
  {
    time: "Wed, 11:02 PM",
    text: "Priya's son has had a cough for two days. She messages Sunrise Family Clinic on WhatsApp and books Dr. Meera Rao for Thursday, 6:30 PM. Nobody at the clinic is awake. Nobody needs to be.",
  },
  {
    time: "Thu, 9:00 AM",
    text: "Lakshmi opens the front desk. Priya's booking is already in Dr. Meera's evening queue, along with the others that came in overnight.",
  },
  {
    time: "10:20 AM",
    text: "A walk-in. Lakshmi adds him to Dr. Anil Kumar's queue. No register, no overlapping slots.",
  },
  {
    time: "1:15 PM",
    text: "A patient types “reception” to ask about parking. The chat comes to Lakshmi, and she answers it herself.",
  },
  {
    time: "6:25 PM",
    text: "Priya and Aarav arrive and are checked in. Dr. Meera opens Aarav's history before he sits down, writes her notes and sets a follow-up for next week.",
  },
  {
    time: "9:30 PM",
    text: "The evening session ends. One patient didn't come. They're marked as a no-show, and they'll be on the call-back list in the morning.",
  },
];

const comparison = [
  {
    situation: "A patient wants to book at 11 PM",
    before: "The phone rings out. They try again tomorrow, or go somewhere else.",
    after: "They book on WhatsApp. It's in the queue when you open.",
  },
  {
    situation: "Two patients ask for the same slot",
    before: "Both get written into the register. You find out when both arrive.",
    after: "Patients only see times that are still free.",
  },
  {
    situation: "A patient can't make it",
    before: "Nobody tells you. The slot sits empty.",
    after: "They cancel on WhatsApp and the slot opens up again.",
  },
  {
    situation: "What happened at the last visit?",
    before: "Someone searches old registers and files.",
    after: "The history opens with the patient.",
  },
  {
    situation: "Who is due for a follow-up?",
    before: "Nobody knows until the patient calls.",
    after: "It's listed on the dashboard.",
  },
  {
    situation: "Who didn't turn up this week?",
    before: "Lost somewhere in the register.",
    after: "A short list, ready to call back.",
  },
];

const steps = [
  {
    title: "A short call",
    text: "Tell us how your clinic runs: your doctors, their sessions and timings, and how you handle walk-ins today.",
  },
  {
    title: "We set up your clinic",
    text: "We add your doctors, sessions and booking times, and connect your clinic's WhatsApp number. We'll show your front desk around.",
  },
  {
    title: "Patients start booking",
    text: "Tell patients they can book on WhatsApp. Bookings go straight into each doctor's queue.",
  },
];

const faqs: FaqItem[] = [
  {
    q: "Do patients need to install an app?",
    a: (
      <p>
        No. Just WhatsApp, which they already have. They message your clinic&apos;s number and book
        in the chat.
      </p>
    ),
  },
  {
    q: "What if a patient wants to talk to a person?",
    a: (
      <p>
        They type &ldquo;reception&rdquo; at any point. The chat goes to your front desk, and one of
        your staff replies.
      </p>
    ),
  },
  {
    q: "Can I use my clinic's own WhatsApp number?",
    a: (
      <p>
        Yes. Patients message your clinic&apos;s number and see your clinic&apos;s name, with
        &ldquo;powered by Practice Up&rdquo; underneath. We connect the number through
        WhatsApp&apos;s official Business Platform during setup. If the number is in daily use on a
        phone today, we&apos;ll go through what changes before we connect it.
      </p>
    ),
  },
  {
    q: "What happens to my data if I stop using Practice Up?",
    a: (
      <p>
        Tell us, and we&apos;ll give you a copy of your clinic&apos;s data and then delete it from
        our systems, unless the law requires us to keep something. Your clinic&apos;s data belongs
        to your clinic.
      </p>
    ),
  },
  {
    q: "We have an evening session that runs past midnight. Will booking work?",
    a: <p>Yes. Booking works at any hour, including sessions that cross midnight.</p>,
  },
  {
    q: "Will you message my patients with offers or promotions?",
    a: (
      <p>
        No. Messages are only sent in reply to a patient, or about an appointment they asked for.
        Patients can reply STOP at any time. Read our{" "}
        <Link href="/whatsapp-policy">WhatsApp Messaging Policy</Link>.
      </p>
    ),
  },
  {
    q: "How much does it cost?",
    a: (
      <p>
        We&apos;re in early access and agree pricing with each clinic.{" "}
        <Link href="/contact">Get in touch</Link> and we&apos;ll tell you what it would cost for
        yours.
      </p>
    ),
  },
];

export default function Home() {
  const tel = phoneDigits(site.phone);

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={`container grid12 ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className="kicker">For small clinics and doctors in India</p>
            <h1>Appointments on WhatsApp. A calmer front&nbsp;desk.</h1>
            <p className="lead">
              Patients book, reschedule and cancel on your clinic&apos;s WhatsApp, at any hour. Your
              receptionist and doctors work from one live queue instead of a ringing phone and a
              paper register.
            </p>
            <div className={styles.heroActions}>
              <Link href="/contact" className="btn btn-primary">
                Request a demo
              </Link>
              <p className={styles.heroAlt}>
                or call{" "}
                {tel ? <a href={`tel:${tel}`}>{site.phone}</a> : <span>{site.phone}</span>}
              </p>
            </div>
            <p className={styles.heroNote}>
              Now onboarding our first clinics. We set up each one ourselves.
            </p>
          </div>
          <div className={styles.heroPhone}>
            <PhoneChat />
          </div>
        </div>
      </section>

      {/* Quote band */}
      <section className={`on-tint ${styles.band}`} aria-label="In short">
        <div className="container">
          <p className={styles.bandQuote}>
            Patients book on WhatsApp at 11&nbsp;PM. Your receptionist sees it at 9&nbsp;AM,
            already in the queue.
          </p>
        </div>
      </section>

      {/* Clinic dashboard */}
      <section className="section on-white" aria-labelledby="dashboard-title">
        <div className="container">
          <div className={styles.dashHead}>
            <p className="kicker">Clinic dashboard</p>
            <h2 id="dashboard-title">The questions you ask at the end of the week, answered</h2>
            <p className="lead">
              Appointments, visits, no-shows, cancellations, new patients and WhatsApp bookings for
              the last 7, 30 or 90 days, each next to the period before.
            </p>
          </div>
          <div className="grid12">
            <div className={styles.dashShot}>
              <Screenshot file="dashboard.png" caption="The clinic dashboard, shown with sample data for a made-up clinic" />
            </div>
            <div className={styles.dashQuestions}>
              <OwnerQuestions />
              <p className={styles.dashMore}>
                <Link href="/features#dashboard" className="arrow-link">
                  Everything on the dashboard
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* A day at the clinic */}
      <section className="section" aria-labelledby="day-title">
        <div className="container grid12">
          <div className={styles.sideHead}>
            <h2 id="day-title">One day at Sunrise Family Clinic</h2>
            <p className="muted">
              Two doctors, one receptionist, a morning and an evening session in Vijayawada. The
              clinic is made up. The day is not unusual.
            </p>
          </div>
          <ol className={styles.timeline}>
            {day.map((d) => (
              <li key={d.time}>
                <span className={styles.time}>{d.time}</span>
                <p>{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What it does */}
      <section className="section on-white rule-top" aria-labelledby="what-title">
        <div className="container">
          <div className={styles.headRow}>
            <h2 id="what-title">What Practice Up does</h2>
            <Link href="/features" className="arrow-link">
              See each part in detail
            </Link>
          </div>
          <ul className="rows">
            {features.map((f) => (
              <li key={f.id}>
                <h3>
                  <Link href={`/features#${f.id}`} className={styles.rowLink}>
                    {f.title}
                  </Link>
                </h3>
                <p>{f.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Before / after */}
      <section className="section" aria-labelledby="compare-title">
        <div className="container">
          <h2 id="compare-title" className={styles.narrowHead}>
            No more double-booked slots in the paper register
          </h2>
          <p className="lead">The same situations, every week. Here&apos;s how they change.</p>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">At the clinic</th>
                  <th scope="col">With a phone and a register</th>
                  <th scope="col">With Practice Up</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.situation}>
                    <th scope="row">{row.situation}</th>
                    <td data-label="With a phone and a register">{row.before}</td>
                    <td data-label="With Practice Up">{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section rule-top" aria-labelledby="how-title">
        <div className="container grid12">
          <div className={styles.sideHead}>
            <h2 id="how-title">How we get you started</h2>
            <p className="muted">What happens after you get in touch.</p>
          </div>
          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className={styles.stepNum} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Data */}
      <section className="section on-tint" aria-labelledby="data-title">
        <div className="container grid12">
          <div className={styles.dataCopy}>
            <h2 id="data-title">Your patients&apos; data</h2>
            <p className="lead">
              Patients trust you with their health. You should know exactly where their details go.
            </p>
            <Link href="/privacy" className="arrow-link">
              Read the Privacy Policy
            </Link>
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>Stored in India</dt>
              <dd>Patient and clinic data is stored in India, in the Mumbai region.</dd>
            </div>
            <div>
              <dt>Each clinic kept separate</dt>
              <dd>Your clinic&apos;s data is kept apart from every other clinic&apos;s.</dd>
            </div>
            <div>
              <dt>Not for sale</dt>
              <dd>
                We use it only to run appointments and your clinic. We don&apos;t sell it, and we
                don&apos;t use it for advertising.
              </dd>
            </div>
            <div>
              <dt>Patients can ask for deletion</dt>
              <dd>
                A patient can ask your clinic, or us, to see, correct or delete their details.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Who we are */}
      <section className="section" aria-labelledby="who-title">
        <div className="container grid12">
          <div className={styles.whoHead}>
            <h2 id="who-title">Who we are</h2>
          </div>
          <div className={styles.whoText}>
            <p className="lead">
              Practice Up is a small team building software for clinics in India. We&apos;re
              onboarding our first clinics right now.
            </p>
            <p>
              That means we don&apos;t have hundreds of customers or a sales team. It does mean
              you&apos;ll deal with the people who build the product, we&apos;ll set up your clinic
              ourselves, and what you tell us will shape what we build next.
            </p>
            <Link href="/about" className="arrow-link">
              More about us
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section on-white rule-top" aria-labelledby="faq-title">
        <div className="container grid12">
          <div className={styles.sideHead}>
            <h2 id="faq-title">Questions clinics ask us</h2>
          </div>
          <div className={styles.sideBody}>
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      <TalkToUs />
    </>
  );
}
