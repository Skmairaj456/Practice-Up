import type { Metadata } from "next";
import Image from "next/image";
import TalkToUs from "@/components/TalkToUs";
import { site } from "@/site.config";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "Practice Up is a small team building software for clinics in India, starting with appointment booking on WhatsApp.",
  alternates: { canonical: "/about" },
};

const beliefs = [
  {
    title: "Simple enough for a busy morning",
    text: "If your receptionist needs training to use it, we've built it wrong.",
  },
  {
    title: "Your clinic's name comes first",
    text: "Patients are talking to your clinic. That's the name they see on WhatsApp.",
  },
  {
    title: "Patient data is not ours to sell",
    text: "We keep it in India and use it only to run appointments and your clinic.",
  },
  {
    title: "Doctors make the clinical decisions",
    text: "Practice Up keeps the records tidy. It doesn't give medical advice.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker">About</p>
          <h1>A small team, building for the clinic down the road</h1>
        </div>
      </header>

      <section className="section">
        <div className="container grid12">
          <div className={styles.text}>
            <p className="lead">
              {site.name} is a small team building software for clinics in India. We&apos;re
              onboarding our first clinics right now.
            </p>
            <h2>Why we started</h2>
            <p>
              Most small clinics we know still run on a phone and a paper register. The receptionist
              answers calls while the waiting room fills up. Calls after closing go unanswered. Two
              patients turn up for the same slot. Finding someone&apos;s last visit means turning
              pages.
            </p>
            <p>
              Patients, meanwhile, are on WhatsApp all day. So we started there: let them book on
              WhatsApp at any hour, and put those bookings straight into a queue the front desk can
              run and the doctor can see.
            </p>
            <h2>What being early means for you</h2>
            <p>
              We don&apos;t have hundreds of clinics, and we won&apos;t pretend to. What we can offer
              is attention. We set up each clinic ourselves, you talk to the people who build the
              product, and your feedback changes what we build next.
            </p>
          </div>
          <div className={styles.aside}>
            <Image
              src="/logo-full.png"
              alt={`${site.name} logo`}
              width={540}
              height={509}
              className={styles.logo}
            />
          </div>
        </div>
      </section>

      <section className="section on-white rule-top" aria-labelledby="beliefs-title">
        <div className="container grid12">
          <h2 id="beliefs-title" className={styles.beliefsHead}>
            What we hold to
          </h2>
          <ol className={styles.beliefs}>
            {beliefs.map((b, i) => (
              <li key={b.title}>
                <span className={styles.n} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <TalkToUs />
    </>
  );
}
