import Link from "next/link";
import { isPlaceholder, phoneDigits, site } from "@/site.config";
import styles from "./TalkToUs.module.css";

/** Closing section with real contact options, not just a form. */
export default function TalkToUs({
  title = "Talk to us",
  text = "We're onboarding our first clinics now and setting each one up ourselves. Tell us how your clinic runs, and we'll show you Practice Up with your own doctors and timings.",
}: {
  title?: string;
  text?: string;
}) {
  const tel = phoneDigits(site.phone);
  return (
    <section className="section on-white rule-top" aria-labelledby="talk-title">
      <div className="container grid12">
        <div className={styles.copy}>
          <h2 id="talk-title">{title}</h2>
          <p className="lead">{text}</p>
          <Link href="/contact" className="btn btn-primary">
            Request a demo
          </Link>
        </div>
        <dl className={styles.details}>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>{tel ? <a href={`tel:${tel}`}>{site.phone}</a> : site.phone}</dd>
          </div>
          {!isPlaceholder(site.address) && (
            <div>
              <dt>Office</dt>
              <dd>{site.address}</dd>
            </div>
          )}
        </dl>
      </div>
    </section>
  );
}
