import type { Metadata } from "next";
import { Consultation } from "@/components/sections/consultation";
import { buildMetadata } from "@/lib/seo";

export const maxDuration = 30;

export const metadata: Metadata = buildMetadata({
  title: "Book a Consultation",
  description:
    "Request a consultation with Riyad Sarkar for authorised account recovery support, incident triage or practical account security guidance.",
  path: "/consultation",
});

export default function ConsultationPage() {
  return (
    <main className="portfolio portfolio-consultation">
      <Consultation variant="page" />
    </main>
  );
}
