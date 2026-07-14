import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Seo } from "@/components/site/Seo";
import { COMPANY } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/seo";

const SECTIONS = [
  {
    heading: "1. About these terms",
    body: [
      "These Terms & Conditions govern your use of this website and outline the general framework under which GP Mercatus (a unit of Admirable Group) provides services. Specific projects are governed by individual proposals and service agreements, which take precedence over these general terms.",
    ],
  },
  {
    heading: "2. Services and proposals",
    body: [
      "Service scope, deliverables, timelines and fees are defined in written proposals. A project begins once the proposal is accepted and the first milestone payment is received. Estimates shared before a signed proposal are indicative and not binding.",
    ],
  },
  {
    heading: "3. Payments and milestones",
    body: [
      "Projects are billed against defined milestones as set out in each proposal. Invoices are payable within the stated period. Work may be paused on accounts with overdue invoices after written notice. Third-party costs (hosting, licences, ad spend, APIs) are billed at cost and payable directly by the client wherever possible.",
    ],
  },
  {
    heading: "4. Client responsibilities",
    body: [
      "Timely delivery depends on timely inputs: content, feedback, approvals and access to necessary accounts. Delays in client inputs may proportionally shift delivery dates. The client warrants that all materials provided to us (text, images, data) are owned or licensed by them.",
    ],
  },
  {
    heading: "5. Intellectual property",
    body: [
      "Upon full payment for the relevant milestone or engagement, all creative assets, reports and deliverables created for the client are assigned to the client. We retain rights over our pre-existing tools, frameworks and know-how used in delivery.",
      "We may reference completed non-confidential work in our marketing materials unless an NDA or written request states otherwise.",
    ],
  },
  {
    heading: "6. Service standards",
    body: [
      "We deliver services with professional skill and care. We do not warrant outcomes controlled by third parties — such as specific search rankings, ad platform behaviour or social platform policies — though every engagement is managed toward the agreed goals.",
    ],
  },
  {
    heading: "7. Limitation of liability",
    body: [
      "To the maximum extent permitted by law, our aggregate liability for any claim arising from a project is limited to the fees paid for that project. We are not liable for indirect or consequential losses, including lost profits or data, arising from the use of delivered work after handover.",
    ],
  },
  {
    heading: "8. Confidentiality",
    body: [
      "Both parties agree to keep confidential information confidential — including business plans, data, credentials and unreleased products — during and after the engagement. We are happy to execute mutual NDAs before detailed discussions.",
    ],
  },
  {
    heading: "9. Governing law",
    body: [
      "These terms are governed by the laws of India, with courts in New Delhi having exclusive jurisdiction. We'll always attempt good-faith resolution before anything formal.",
      "Last updated: January 1, 2026.",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <Seo
        title="Terms & Conditions | GP Mercatus"
        description="The terms governing GP Mercatus services and website use: proposals, payments, intellectual property, warranties, confidentiality and liability."
        path="/terms"
        jsonLd={[breadcrumbJsonLd([{ name: "Terms & Conditions", path: "/terms" }])]}
      />

      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="The ground rules for working together — written to be read, not to hide things."
        crumbs={[{ name: "Terms & Conditions", path: "/terms" }]}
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
                  <span className="font-bold">Questions about these terms?</span> {COMPANY.legalName} ·{" "}
                  {COMPANY.email} · {COMPANY.phoneDisplay}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
