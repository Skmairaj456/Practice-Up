import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { isPlaceholder, phoneDigits, site } from "@/site.config";
import styles from "./Footer.module.css";

/** Current year, cached for a day so pages stay static. */
async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();
  const tel = phoneDigits(site.phone);

  return (
    <footer className={styles.footer}>
      <div className={`container grid12 ${styles.top}`}>
        <div className={styles.brand}>
          <Image src="/logo-full.png" alt={site.name} width={540} height={509} className={styles.logo} />
          <p className={styles.blurb}>
            Appointment booking on WhatsApp, a live front desk and a doctor&apos;s workspace, for
            small clinics in India.
          </p>
        </div>

        <div className={styles.contact}>
          <h2 className={styles.heading}>Business details</h2>
          <address className={styles.address}>
            <strong>{site.legalName}</strong>
            <span>{site.address}</span>
            <span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </span>
            <span>{tel ? <a href={`tel:${tel}`}>{site.phone}</a> : site.phone}</span>
          </address>
          {!isPlaceholder(site.udyamNumber) && (
            <p className={styles.fine}>Udyam Registration No. {site.udyamNumber}</p>
          )}
        </div>

        <nav aria-label="Footer" className={styles.navA}>
          <h2 className={styles.heading}>Product</h2>
          <ul className={styles.links}>
            <li><Link href="/features">Features</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <nav aria-label="Policies" className={styles.navB}>
          <h2 className={styles.heading}>Policies</h2>
          <ul className={styles.links}>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms of Service</Link></li>
            <li><Link href="/whatsapp-policy">WhatsApp Messaging Policy</Link></li>
          </ul>
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>
          © {year} {site.name}. Made in India.
        </p>
        <p>WhatsApp is a trademark of Meta Platforms, Inc. {site.name} is not affiliated with Meta.</p>
      </div>
    </footer>
  );
}
