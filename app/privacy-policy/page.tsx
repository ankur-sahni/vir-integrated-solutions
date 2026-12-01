import type { Metadata } from "next";
import { pageSeo } from "@/config/seo";
import { pageMetadata } from "@/lib/seo";
import { fullAddress, site } from "@/config/site";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = pageMetadata("/privacy-policy", pageSeo.privacy);

const UPDATED = "30 November 2026";

// TODO: client to review this policy (ideally with legal advice) before launch.
const sections = [
  {
    title: "What we collect",
    body: [
      "When you send an enquiry, we collect the details you enter: your name, company, phone number, and optionally your email address, city and message, along with the requirement you choose.",
      "We do not ask for payment details, and the website does not create accounts.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use your details only to respond to your enquiry, prepare a proposal and provide the services you ask for. We do not sell or rent your details to anyone.",
    ],
  },
  {
    title: "How enquiries reach us",
    body: [
      "Enquiry forms are delivered to our team by email through Resend, an email delivery provider. If you choose WhatsApp, your message goes through WhatsApp and is covered by WhatsApp's own privacy policy.",
    ],
  },
  {
    title: "Analytics",
    body: [
      "We use Vercel Web Analytics to count page views and enquiry clicks. It does not use cookies and does not identify individual visitors.",
    ],
  },
  {
    title: "Maps",
    body: [
      "The map on our Contact page loads from Google only when you choose to show it. Google's privacy policy applies to that content.",
    ],
  },
  {
    title: "How long we keep it",
    body: ["We keep enquiry details for as long as needed to respond and to maintain our business relationship, then delete them."],
  },
  {
    title: "Your choices",
    body: [
      `You can ask us to see, correct or delete the details you have shared with us. Write to ${site.email} and we will respond promptly.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/privacy-policy", label: "Privacy policy" },
        ]}
        eyebrow="Legal"
        title="Privacy policy."
        text={`How ${site.name} handles the details you share with us.`}
        actions={false}
      />
      <section className="bg-white py-16 md:py-24 lg:py-32">
        <div className="container-x">
          <div className="max-w-[68ch]">
            <p className="text-small text-navy/70">Last updated {UPDATED}</p>
            {sections.map((s) => (
              <div key={s.title} className="mt-12">
                <h2 className="text-h3 text-navy">{s.title}</h2>
                {s.body.map((para) => (
                  <p key={para} className="mt-4 text-navy/75">
                    {para}
                  </p>
                ))}
              </div>
            ))}
            <div className="mt-12">
              <h2 className="text-h3 text-navy">Contact</h2>
              <p className="mt-4 text-navy/75">
                {site.name}, {fullAddress}. Email{" "}
                <a href={`mailto:${site.email}`} className="font-medium text-blue underline-offset-4 hover:underline">
                  {site.email}
                </a>{" "}
                or call {site.phones[0]}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
