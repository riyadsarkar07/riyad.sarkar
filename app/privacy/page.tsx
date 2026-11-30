import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";
import { buildMetadata } from "@/lib/seo";
import { profile } from "@/data/content";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Riyad Sarkar collects, uses and protects personal information on this website and client portal.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="25 October 2026">
      <p>
        This policy explains how {profile.name} (&quot;I&quot;, &quot;me&quot;) handles information you share through
        riyadsarkar.com, the consultation form, email support, and the authenticated client portal.
      </p>

      <h2>Information I collect</h2>
      <ul>
        <li>Account details you provide when you register: name, email, phone, and password (stored by the authentication provider).</li>
        <li>Consultation and appointment details: service type, preferred date and time, timezone, and case description.</li>
        <li>Support messages and optional file attachments you upload.</li>
        <li>Technical data needed to run the site, such as IP address for rate limiting and essential preference storage (theme, language).</li>
      </ul>

      <h2>How it is used</h2>
      <p>
        Information is used to provide recovery and security support, handle bookings, reply to support conversations and protect the service from abuse.
      </p>

      <h2>Storage and security</h2>
      <p>
        Portal records are stored with Supabase. Access is governed by account ownership and staff/admin permissions. Contact and booking notifications may be processed by Resend or the configured EmailJS fallback. Avoid submitting passwords, authentication codes, recovery codes or unnecessary personal documents.
      </p>

      <h2>Cookies and local storage</h2>
      <p>
        Local storage is used for theme, language and interface preferences. Authentication uses session cookies. You can clear preferences in your browser; clearing authentication cookies may sign you out.
      </p>

      <h2>Retention</h2>
      <p>
        Account, appointment and support records may be retained to operate the portal and review cases. A fixed retention schedule has not yet been published. You may request deletion of your account data by emailing{" "}
        {profile.email}.
      </p>

      <h2>Your choices</h2>
      <p>
        You can access or update profile details in the client portal, close support tickets, and request
        cancellation of appointments. For any privacy request, contact {profile.email}.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: {profile.email}. This page is a practical notice for clients and visitors;
        it is not a substitute for legal advice.
      </p>
    </LegalPage>
  );
}
