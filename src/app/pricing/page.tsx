import type { Metadata } from "next";
import Link from "next/link";
import TalkToUs from "@/components/TalkToUs";
import { features } from "@/content/features";
import styles from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Practice Up is in early access. Contact us for pricing for your clinic.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker">Pricing</p>
          <h1>Early access: contact us for pricing</h1>
          <p className="lead">
            We&apos;re working with our first clinics and agree pricing with each one. Tell us how
            many doctors you have and how your sessions run, and we&apos;ll tell you what it would
            cost.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container grid12">
          <div className={styles.side}>
            <h2>What early access includes</h2>
            <p className="muted">Everything Practice Up does today.</p>
            <Link href="/contact" className="btn btn-primary">
              Ask about pricing
            </Link>
          </div>
          <ul className={`rows ${styles.list}`}>
            {features.map((f) => (
              <li key={f.id}>
                <h3>{f.title}</h3>
                <p>{f.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TalkToUs title="Questions about cost?" text="Write or call. We'll answer plainly, and there's no obligation." />
    </>
  );
}
