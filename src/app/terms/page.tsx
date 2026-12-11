import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { BusinessIdentity } from "@/components/LegalPage";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using Practice Up and this website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        These terms apply to {site.name}&apos;s clinic software (the &ldquo;Service&rdquo;) and to
        this website. By using the Service or this website, you agree to them.
      </p>

      <h2 id="who-we-are">1. Who we are</h2>
      <p>
        {site.name} is run by {site.legalName}, a sole proprietorship registered in India
        (&ldquo;{site.name}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
      </p>
      <BusinessIdentity />
      <p>
        &ldquo;Clinic&rdquo; or &ldquo;you&rdquo; means the clinic, doctor or practice that signs up
        to use the Service, and its staff.
      </p>

      <h2 id="service">2. The Service</h2>
      <p>The Service currently includes:</p>
      <ul>
        <li>appointment booking, rescheduling and cancellation over the clinic&apos;s WhatsApp number;</li>
        <li>a front-desk workspace for the day&apos;s queue, check-in, walk-ins, holds and no-shows;</li>
        <li>a doctor workspace for patient history, consultation notes, a structured clinical assessment and follow-up dates;</li>
        <li>a clinic dashboard with appointment and visit numbers;</li>
        <li>handover of a WhatsApp chat to the clinic&apos;s reception when a patient asks.</li>
      </ul>
      <p>
        The Service is in early access. Features may change as we improve it, and we will tell you
        about important changes.
      </p>

      <h2 id="no-medical-advice">3. No medical advice</h2>
      <p>
        <strong>{site.name} does not provide medical advice, diagnosis or treatment.</strong> It is a
        tool that helps clinics manage appointments and records. All clinical decisions, and
        everything written in consultation notes, assessments and follow-ups, are the
        responsibility of the clinic and its doctors.
      </p>
      <p>
        <strong>The Service is not for emergencies.</strong> Patients with a medical emergency
        should call 112 or go to the nearest hospital, not send a WhatsApp message.
      </p>

      <h2 id="clinic-responsibilities">4. Your responsibilities as a clinic</h2>
      <ul>
        <li>Give us accurate information about your clinic, doctors and timings.</li>
        <li>Keep staff logins private, and remove access for staff who leave.</li>
        <li>
          You are the Data Fiduciary for your patients&apos; data under the Digital Personal Data
          Protection Act, 2023. You are responsible for having a lawful basis, including consent
          where needed, to process it, and for responding to your patients&apos; requests. We will
          help you as your Data Processor.
        </li>
        <li>
          Follow the laws and professional rules that apply to your practice, including on
          medical records.
        </li>
        <li>
          Follow WhatsApp&apos;s Business terms and policies and our{" "}
          <Link href="/whatsapp-policy">WhatsApp Messaging Policy</Link>. In short: message patients
          only in reply to them or about appointments they asked for. No promotional or bulk
          messages, and no sale of medicines.
        </li>
      </ul>

      <h2 id="acceptable-use">5. Things you must not do</h2>
      <ul>
        <li>Use the Service for anything unlawful, misleading or harmful.</li>
        <li>Send spam, promotional or bulk messages through the Service.</li>
        <li>Sell or promote medicines or prescription drugs through the Service.</li>
        <li>Try to access another clinic&apos;s data, or break or overload the Service.</li>
        <li>Copy, resell or reverse-engineer the Service.</li>
      </ul>

      <h2 id="fees">6. Fees</h2>
      <p>
        Pricing during early access is agreed with each clinic directly. Any fees, billing periods
        and payment terms will be set out in writing before you are charged.
      </p>

      <h2 id="data">7. Your data</h2>
      <p>
        Your clinic&apos;s data belongs to your clinic. We use it only to provide the Service, as
        described in our <Link href="/privacy">Privacy Policy</Link>. Data is stored in India, in the
        Mumbai region, and kept separate from other clinics&apos; data. When you stop using the
        Service, we will return or delete your data within a reasonable period, unless the law
        requires us to keep it.
      </p>

      <h2 id="availability">8. Availability</h2>
      <p>
        We work to keep the Service running at all times, but we cannot promise it will never be
        interrupted. WhatsApp messaging depends on Meta&apos;s platform, which we do not control. We
        may need short breaks for maintenance.
      </p>

      <h2 id="ip">9. Our intellectual property</h2>
      <p>
        The Service, this website and the {site.name} name and logo belong to us. You get a right to
        use the Service for your clinic while these terms apply. Nothing else is transferred.
      </p>

      <h2 id="liability">10. Disclaimers and limits on liability</h2>
      <p>
        The Service is provided &ldquo;as is&rdquo; during early access. To the extent the law
        allows, we are not liable for indirect or consequential losses, lost profits, or for
        clinical decisions made by the clinic. Our total liability for any claim is limited to the
        fees you paid us in the 12 months before the claim. Nothing in these terms limits liability
        that cannot be limited by law.
      </p>

      <h2 id="indemnity">11. Indemnity</h2>
      <p>
        You agree to cover our reasonable losses arising from your breach of these terms, your
        misuse of the Service, or the clinical care your clinic provides.
      </p>

      <h2 id="termination">12. Suspension and ending</h2>
      <p>
        You can stop using the Service at any time by telling us. We may suspend or end your access
        if you seriously breach these terms, for example by sending spam or misusing patient data.
        Where we can, we will warn you first.
      </p>

      <h2 id="law">13. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Courts with jurisdiction over our registered
        address have exclusive jurisdiction.
      </p>

      <h2 id="website">14. Using this website</h2>
      <p>
        Information on this website is for general information about {site.name}. Please do not
        submit patient or medical information through the contact form.
      </p>

      <h2 id="changes">15. Changes</h2>
      <p>
        We may update these terms. We will change the &ldquo;Last updated&rdquo; date at the top and
        tell clinics about important changes before they take effect.
      </p>

      <h2 id="contact">16. Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
