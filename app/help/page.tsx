import { PageShell } from "@/components/page-shell";
export default function HelpPage() {
  return (
    <PageShell>
      <section className="page-hero">
        <div className="shell narrow">
          <p className="eyebrow">Help and safety</p>
          <h1>Stop and ask when something is unclear</h1>
          <p>
            Simple guidance for buyers, sellers and communities using Umeli.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="shell faq-list">
          <article>
            <h2>Someone asks me to pay Umeli directly</h2>
            <p>
              Do not pay. The first release will not hold money, deposits or
              escrow funds.
            </p>
          </article>
          <article>
            <h2>A village or ward is incorrect</h2>
            <p>
              Submit a correction when the pilot opens. The existing source,
              suggested change, reviewer and decision will be recorded.
            </p>
          </article>
          <article>
            <h2>Does a listing mean Umeli has checked the seller?</h2>
            <p>
              No. Umeli does not certify identity, ownership, land rights or authority to advertise. Conduct your own due diligence before agreeing or paying.
            </p>
          </article>
          <article>
            <h2>I am being pressured or harassed</h2>
            <p>
              Do not share unnecessary personal details. When listings open, the contact listing agent action will reveal the consenting agent’s telephone number. Report suspicious or abusive listings.
            </p>
          </article>
        </div>
      </section>
    </PageShell>
  );
}
