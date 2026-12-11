import type { Metadata } from "next";
import OwnerQuestions from "@/components/OwnerQuestions";
import PhoneChat from "@/components/PhoneChat";
import Screenshot from "@/components/Screenshot";
import TalkToUs from "@/components/TalkToUs";
import { dashboardParts } from "@/content/dashboard";
import { features } from "@/content/features";
import styles from "./features.module.css";

export const metadata: Metadata = {
  title: "Features",
  description:
    "WhatsApp appointment booking, a live front-desk queue, a doctor's workspace with notes and follow-ups, and a clinic dashboard. Hosted in India.",
  alternates: { canonical: "/features" },
};

const main = features.filter((f) => f.id === "whatsapp-booking" || f.screenshot);
const details = features.filter((f) => !main.includes(f));

export default function FeaturesPage() {
  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker">Features</p>
          <h1>From the patient&apos;s first message to the follow-up</h1>
          <p className="lead">
            Practice Up connects your clinic&apos;s WhatsApp to the front desk and the
            doctor&apos;s room. Here is each part, and what it&apos;s for.
          </p>
          <nav aria-label="On this page" className={styles.toc}>
            <ol>
              {features.map((f) => (
                <li key={f.id}>
                  <a href={`#${f.id}`}>{f.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </header>

      {main.map((f, i) =>
        f.id === "dashboard" ? (
          <section
            key={f.id}
            id={f.id}
            aria-labelledby="dashboard-title"
            className={`section rule-top ${i % 2 === 1 ? "on-white" : ""}`}
          >
            <div className="container">
              <div className={styles.dashHead}>
                <p className={styles.num}>{String(i + 1).padStart(2, "0")}</p>
                <h2 id="dashboard-title">{f.title}</h2>
                <p className="lead">
                  The questions a clinic owner asks at the end of the week, answered without
                  counting pages in a register.
                </p>
              </div>
              <div className="grid12">
                <div className={styles.dashShot}>
                  <Screenshot file={f.screenshot!.file} caption={f.screenshot!.caption} />
                </div>
                <div className={styles.dashQuestions}>
                  <OwnerQuestions />
                </div>
              </div>

              <div className={`grid12 ${styles.dashParts}`}>
                <h3 className={styles.dashPartsHead}>What&apos;s on the dashboard</h3>
                <ul className={`rows ${styles.dashPartsList}`}>
                  {dashboardParts.map((p) => (
                    <li key={p.title}>
                      <h4 className={styles.partTitle}>{p.title}</h4>
                      <p>{p.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ) : (
        <section
          key={f.id}
          id={f.id}
          aria-labelledby={`${f.id}-title`}
          className={`section ${i % 2 === 1 ? "on-white" : ""} ${i > 0 ? "rule-top" : ""}`}
        >
          <div className={`container grid12 ${styles.feature}`}>
            <div className={styles.copy}>
              <p className={styles.num}>{String(i + 1).padStart(2, "0")}</p>
              <h2 id={`${f.id}-title`}>{f.title}</h2>
              {f.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <ul className={styles.points}>
                {f.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className={f.screenshot ? styles.shot : styles.phone}>
              {f.screenshot ? (
                <Screenshot file={f.screenshot.file} caption={f.screenshot.caption} />
              ) : (
                <PhoneChat start="start" />
              )}
            </div>
          </div>
        </section>
        ),
      )}

      <section className="section on-tint" aria-labelledby="details-title">
        <div className="container grid12">
          <div className={styles.detailsHead}>
            <h2 id="details-title">The details that matter</h2>
          </div>
          <ul className={`rows ${styles.detailsList}`}>
            {details.map((f) => (
              <li key={f.id} id={f.id}>
                <h3>{f.title}</h3>
                <div>
                  {f.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TalkToUs />
    </>
  );
}
