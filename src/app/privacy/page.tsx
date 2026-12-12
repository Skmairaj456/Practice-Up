import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { BusinessIdentity } from "@/components/LegalPage";
import { isPlaceholder, phoneDigits, site } from "@/site.config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Practice Up collects, uses, stores and protects personal data, written for India's Digital Personal Data Protection Act, 2023.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains how {site.name} handles personal data. It is written for India&apos;s
        Digital Personal Data Protection Act, 2023 (the &ldquo;DPDP Act&rdquo;) and the rules made
        under it. We have tried to keep it in plain language.
      </p>

      <h2 id="who-we-are">1. Who we are</h2>
      <p>
        {site.name} is clinic software for clinics and doctors in India. {site.legalName} is
        a sole proprietorship registered in India (&ldquo;{site.name}&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;). Our contact details:
      </p>
      <BusinessIdentity />

      <h2 id="our-role">2. Our role: processor for clinics, fiduciary for our own enquiries</h2>
      <p>The DPDP Act uses two main roles. Which one we play depends on the data.</p>
      <ul>
        <li>
          <strong>For clinics, we are a Data Processor.</strong> When a clinic uses {site.name}, the
          clinic decides why and how its patients&apos; data is used. The clinic is the Data
          Fiduciary (sometimes called the &ldquo;data controller&rdquo;). We process that data only on
          the clinic&apos;s behalf and on its instructions, to run its appointments and clinic
          operations.
        </li>
        <li>
          <strong>For our own website and business, we are a Data Fiduciary.</strong> When you send
          us an enquiry or demo request through this website, or contact us directly, we decide how
          that data is used.
        </li>
      </ul>
      <p>
        If you are a patient, your clinic is your first point of contact for questions about your
        data. You can also contact us and we will help (see section 10).
      </p>

      <h2 id="what-we-collect">3. What we collect</h2>

      <h3>3.1 Patient data, through the clinic&apos;s WhatsApp</h3>
      <p>When a patient messages a clinic&apos;s WhatsApp number that uses {site.name}, we process:</p>
      <ul>
        <li>the patient&apos;s name and WhatsApp phone number;</li>
        <li>the messages they send to the clinic&apos;s number and the replies sent to them;</li>
        <li>
          appointment details: the doctor, date, session and time chosen, and whether the
          appointment was booked, rescheduled, cancelled, attended or missed.
        </li>
      </ul>

      <h3>3.2 Records the clinic adds</h3>
      <p>
        Clinic staff and doctors may add information while using {site.name}, such as patient
        history, consultation notes, a structured clinical assessment and follow-up dates. This is
        health information. It is entered by the clinic, belongs to the clinic, and is processed by
        us only on the clinic&apos;s behalf.
      </p>

      <h3>3.3 Clinic staff accounts</h3>
      <p>
        For each staff member who uses {site.name}, we keep their name, contact details, role and
        login details, so they can sign in and so the clinic can control who sees what.
      </p>

      <h3>3.4 Website enquiries</h3>
      <p>
        When you fill in the demo or early-access form on this website, we collect what you enter:
        your name, clinic name, city, phone number, email address, number of doctors and your
        message. Our servers also briefly see your IP address, which we use to block spam and
        abuse.
      </p>

      <h2 id="purpose">4. Why we use it</h2>
      <p>We use personal data only for appointments and clinic operations. That means:</p>
      <ul>
        <li>letting patients book, reschedule and cancel appointments on WhatsApp;</li>
        <li>handing a chat to the clinic&apos;s reception when a patient asks for it;</li>
        <li>running the clinic&apos;s front-desk queue, doctor workspace and dashboard;</li>
        <li>keeping accounts and data secure, and fixing problems;</li>
        <li>for website enquiries: replying to you and arranging a demo.</li>
      </ul>
      <p>
        We do <strong>not</strong> sell personal data. We do <strong>not</strong> use patient data
        for advertising or marketing, and we do not send promotional messages to patients.
      </p>

      <h2 id="whatsapp">5. WhatsApp and Meta</h2>
      <p>
        Patients reach clinics through WhatsApp, using the WhatsApp Business Platform provided by
        Meta. WhatsApp is the messaging channel: messages pass through Meta&apos;s systems and are
        handled under WhatsApp&apos;s own terms and privacy policy, which we do not control.
      </p>
      <p>
        Each clinic&apos;s WhatsApp shows the clinic&apos;s own name (&ldquo;&lt;Clinic name&gt;,
        powered by {site.name}&rdquo;). Messages are sent only in reply to patients or as updates
        about appointments they asked for. No promotional or bulk messages. Patients can opt out at
        any time by replying <strong>STOP</strong> or contacting their clinic. Read the full{" "}
        <Link href="/whatsapp-policy">WhatsApp Messaging Policy</Link>.
      </p>

      <h2 id="sharing">6. Who we share data with</h2>
      <ul>
        <li>
          <strong>The clinic</strong> the patient is booking with. Each clinic sees only its own
          data.
        </li>
        <li>
          <strong>Service providers</strong> that help us run {site.name}, under contract and only
          for this purpose: our cloud hosting provider (in India), Meta for WhatsApp messaging, and
          our website hosting and email providers for website enquiries.
        </li>
        <li>
          <strong>Authorities</strong>, when the law requires it.
        </li>
      </ul>

      <h2 id="storage">7. Where data is stored</h2>
      <p>
        Patient data, clinic records and staff accounts are stored in India, in the Mumbai region of
        our cloud provider. Each clinic&apos;s data is kept separate from every other clinic&apos;s.
      </p>
      <p>
        Website enquiries are handled by our website hosting and email providers, which may process
        them outside India. Messages sent over WhatsApp are also handled by Meta under its own
        policies.
      </p>

      <h2 id="retention">8. How long we keep it</h2>
      <ul>
        <li>
          <strong>Clinic and patient data:</strong> for as long as the clinic uses {site.name}, and
          as the clinic instructs. When a clinic stops using {site.name}, we return or delete its
          data within a reasonable period, unless the law requires us to keep it longer.
        </li>
        <li>
          <strong>Website enquiries:</strong> for up to 24 months after our last contact with you,
          unless you become a customer or ask us to delete it sooner.
        </li>
      </ul>

      <h2 id="security">9. How we protect it</h2>
      <p>We take reasonable security safeguards to protect personal data, including:</p>
      <ul>
        <li>keeping each clinic&apos;s data separate from every other clinic&apos;s;</li>
        <li>giving access only to signed-in staff of that clinic, and to our team only when needed to support the service;</li>
        <li>hosting in India;</li>
        <li>using encrypted (HTTPS) connections for this website.</li>
      </ul>
      <p>
        If a personal data breach happens, we will inform the affected clinics without delay, and
        will help them inform the Data Protection Board of India and affected people as the law
        requires.
      </p>

      <h2 id="rights">10. Your rights</h2>
      <p>Under the DPDP Act, you have the right to:</p>
      <ul>
        <li>
          <strong>Access:</strong> get a summary of the personal data held about you and how it is
          used;
        </li>
        <li>
          <strong>Correction:</strong> have inaccurate or incomplete data corrected or updated;
        </li>
        <li>
          <strong>Erasure:</strong> have your data deleted when it is no longer needed, unless the
          law requires it to be kept (for example, medical records a clinic must retain);
        </li>
        <li>
          <strong>Withdraw consent:</strong> stop further processing that is based on your consent;
        </li>
        <li>
          <strong>Grievance redressal:</strong> raise a complaint and get a response;
        </li>
        <li>
          <strong>Nominate</strong> someone to exercise these rights for you in case of death or
          incapacity.
        </li>
      </ul>
      <p>
        <strong>Patients:</strong> please contact your clinic first, since the clinic is responsible
        for your data. If you contact us, we will pass your request to the clinic and help them
        respond. To stop WhatsApp messages, reply <strong>STOP</strong>.
      </p>
      <p>
        <strong>Website enquiries:</strong> email us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <p>
        If you are not satisfied with our response, you can complain to the Data Protection Board
        of India.
      </p>

      <h2 id="children">11. Children</h2>
      <p>
        Appointments for children are made by a parent or guardian. Clinics are responsible for
        getting a parent&apos;s or guardian&apos;s consent where the law requires it. We do not
        knowingly collect data from children through this website.
      </p>

      <h2 id="cookies">12. Cookies</h2>
      <p>
        This website uses only cookies that are strictly necessary for it to work. We do not use
        analytics, advertising or tracking cookies.
      </p>

      <h2 id="grievance">13. Grievance Officer</h2>
      <p>For questions or complaints about personal data, contact our Grievance Officer:</p>
      <address style={{ fontStyle: "normal" }}>
        {!isPlaceholder(site.grievanceOfficerName) && (
          <>
            <strong>{site.grievanceOfficerName}</strong>,{" "}
          </>
        )}
        Grievance Officer, {site.name}
        <br />
        {!isPlaceholder(site.address) && (
          <>
            {site.address}
            <br />
          </>
        )}
        Email: <a href={`mailto:${site.email}`}>{site.email}</a>
        <br />
        Phone: <a href={`tel:${phoneDigits(site.phone)}`}>{site.phone}</a>
      </address>
      <p>
        We will acknowledge your complaint promptly and respond within the time required by law.
      </p>

      <h2 id="changes">14. Changes to this policy</h2>
      <p>
        We may update this policy. We will change the &ldquo;Last updated&rdquo; date at the top, and
        tell clinics about important changes.
      </p>
    </LegalPage>
  );
}
