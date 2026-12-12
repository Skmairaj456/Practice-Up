import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { isPlaceholder, phoneDigits, site } from "@/site.config";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact and demo requests",
  description:
    "Request a demo or early access to Practice Up, or email or call us directly.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const tel = phoneDigits(site.phone);
  const wa = phoneDigits(site.whatsappNumber).replace("+", "");

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="kicker">Contact</p>
          <h1>Tell us about your clinic</h1>
          <p className="lead">
            Fill in the form, or email or call us. We&apos;ll get back to you to set up a demo with
            your own doctors and timings.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container grid12">
          <aside className={styles.details} aria-labelledby="direct-title">
            <h2 id="direct-title" className={styles.h2}>
              Reach us directly
            </h2>
            <dl className={styles.list}>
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
              {wa && (
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={`https://wa.me/${wa}`} rel="noopener">
                      {site.whatsappNumber}
                    </a>
                  </dd>
                </div>
              )}
              {!isPlaceholder(site.address) && (
                <div>
                  <dt>Address</dt>
                  <dd>
                    <address>
                      {site.legalName}
                      <br />
                      {site.address}
                    </address>
                  </dd>
                </div>
              )}
            </dl>
          </aside>

          <div className={styles.formCard}>
            <h2 className={styles.h2}>Request a demo</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
