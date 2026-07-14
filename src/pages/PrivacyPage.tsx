import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { COMPANY } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/seo";

const SECTIONS = [
  {
    heading: "1. Information we collect",
    body: [
      "When you contact us through forms, WhatsApp, email or phone, we collect the details you share: your name, email address, phone number, company information and the description of your project or enquiry.",
      "Like most websites, we also collect standard technical data through analytics tools — pages visited, approximate location, device and browser type — to understand how visitors use the site and improve it.",
    ],
  },
  {
    heading: "2. How we use your information",
    body: [
      "We use your information to respond to enquiries, prepare proposals, deliver contracted services, send project communications and — only where you've expressed interest — share relevant updates about our services.",
      "We do not sell, rent or trade your personal information to third parties. Ever.",
    ],
  },
  {
    heading: "3. Cookies and analytics",
    body: [
      "This website uses cookies and similar technologies for essential functionality and anonymous analytics (such as Google Analytics). These help us understand aggregate visitor behavior — they do not personally identify you. You can disable cookies in your browser settings at any time.",
    ],
  },
  {
    heading: "4. Data sharing",
    body: [
      "We share data only with service providers essential to our operations (such as hosting, email and analytics providers), each bound by their own privacy obligations, and where required by law. Client project data is protected under our standard confidentiality terms and, where signed, specific NDAs.",
    ],
  },
  {
    heading: "5. Data security and retention",
    body: [
      "We apply industry-standard safeguards — encrypted connections, access controls and secure infrastructure — to protect your information. Enquiry data is retained for as long as needed to serve you and meet legal obligations, after which it is deleted.",
    ],
  },
  {
    heading: "6. Your rights",
    body: [
      "You may request access to, correction of, or deletion of your personal data at any time. You may also opt out of marketing communications with a single reply. To exercise any of these rights, email us at " + COMPANY.email + ".",
    ],
  },
  {
    heading: "7. Updates to this policy",
    body: [
      "We may update this policy as our services or legal requirements evolve. The latest version will always be available on this page. Material changes will be noted with an updated effective date.",
      "Effective date: January 1, 2026.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Seo
        title="Privacy Policy | GP Mercatus"
        description="How GP Mercatus collects, uses and protects your personal information — including enquiry data, cookies, analytics and your rights."
        path="/privacy-policy"
        jsonLd={[breadcrumbJsonLd([{ name: "Privacy Policy", path: "/privacy-policy" }])]}
      />

      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Plain-language answers on what we collect, why, and the rights you keep. Questions? Email us anytime."
        crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]}
      />

      <section className="py-14 md:py-20">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            {SECTIONS.map((section) => (
              <Reveal key={section.heading} delay={0.03}>
                <div className="mb-10">
                  <h2 className="mb-3 font-display text-xl font-bold md:text-2xl">{section.heading}</h2>
                  {section.body.map((paragraph, i) => (
                    <p key={i} className="mb-3 leading-[1.85] text-foreground/75">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
            <Reveal>
              <div className="rounded-2xl border border-primary/25 bg-primary/5 p-6">
                <p className="text-sm leading-relaxed text-foreground/85">
                  <span className="font-bold">Contact for privacy matters:</span> {COMPANY.legalName},{" "}
                  {COMPANY.addressLine} · {COMPANY.email} · {COMPANY.phoneDisplay}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
