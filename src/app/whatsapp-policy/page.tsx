import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "WhatsApp Messaging Policy",
  description:
    "When clinics using Practice Up send WhatsApp messages, what they never send, and how patients can opt out.",
  alternates: { canonical: "/whatsapp-policy" },
};

export default function WhatsAppPolicyPage() {
  return (
    <LegalPage title="WhatsApp Messaging Policy">
      <p>
        Clinics use {site.name} to let patients book appointments on WhatsApp. This policy explains
        which messages are sent, which are never sent, and how to stop them. It applies to every
        clinic that uses {site.name}.
      </p>

      <h2 id="who">1. Who sends the messages</h2>
      <p>
        Messages come from the clinic&apos;s own WhatsApp Business number. The chat shows the
        clinic&apos;s name, &ldquo;&lt;Clinic name&gt;, powered by {site.name}&rdquo;, so patients
        always know which clinic they are talking to.
      </p>

      <h2 id="when">2. When messages are sent</h2>
      <p>Messages are sent only:</p>
      <ul>
        <li>in reply to a message the patient sent to the clinic; or</li>
        <li>
          as an update about an appointment the patient booked or asked about, such as a
          confirmation, a change or a cancellation.
        </li>
      </ul>

      <h2 id="never">3. What is never sent</h2>
      <ul>
        <li>No promotional or marketing messages.</li>
        <li>No bulk or broadcast messages.</li>
        <li>No offers to sell medicines or prescription drugs.</li>
        <li>No messages to people who have not contacted the clinic.</li>
      </ul>
      <p>
        We do not sell or share patients&apos; phone numbers for marketing. See our{" "}
        <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <h2 id="opt-out">4. How to opt out</h2>
      <ul>
        <li>
          Reply <strong>STOP</strong> in the chat, or
        </li>
        <li>contact the clinic directly and ask them to stop messages.</li>
      </ul>
      <p>
        After you opt out, you will not get further messages unless you message the clinic again,
        for example to book a new appointment.
      </p>

      <h2 id="human">5. Talking to a person</h2>
      <p>
        Type <strong>reception</strong> at any time to reach the clinic&apos;s front desk. A member of
        staff will reply.
      </p>

      <h2 id="emergency">6. Not for emergencies</h2>
      <p>
        WhatsApp booking is not for medical emergencies. In an emergency, call 112 or go to the
        nearest hospital. The chat does not give medical advice.
      </p>

      <h2 id="clinics">7. Rules for clinics</h2>
      <p>
        Clinics using {site.name} must follow this policy and WhatsApp&apos;s own Business and
        Commerce policies. We may suspend messaging for a clinic that breaks these rules.
      </p>

      <h2 id="report">8. Report a problem</h2>
      <p>
        If you received a message you didn&apos;t expect from a clinic using {site.name}, tell us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a> and we will look into it.
      </p>
    </LegalPage>
  );
}
