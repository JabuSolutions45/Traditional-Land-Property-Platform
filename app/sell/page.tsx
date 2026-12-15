import Link from "next/link";
import { PageShell } from "@/components/page-shell";

const sellerSteps = [
  "Confirm your mobile number",
  "Choose the property area",
  "Describe the property for sale or rent",
  "Optionally add local area information and road access",
  "Add property photographs",
  "Provide your personal photograph and ID or passport privately",
  "Consent to publication of listing details and contact number disclosure",
  "Submit the listing for platform review",
];

export default function SellPage() {
  return (
    <PageShell>
      <section className="page-hero seller-hero">
        <div className="shell narrow">
          <p className="eyebrow">Property listings</p>
          <h1>Help buyers and tenants find your property</h1>
          <p>Listings are not open yet. This page explains the planned listing process without collecting personal information.</p>
          <Link className="button button-primary" href="/account">
            How pilot registration will work
          </Link>
        </div>
      </section>
      <section className="section">
        <div className="shell content-grid">
          <div>
            <p className="eyebrow">Listing journey</p>
            <h2>What you will need to do</h2>
            <ol className="numbered-list">
              {sellerSteps.map((step, index) => (
                <li key={step}><span>{index + 1}</span>{step}</li>
              ))}
            </ol>
          </div>
          <aside className="safety-card">
            <h2>Before you begin</h2>
            <ul>
              <li>Your personal photograph and ID or passport will be required for private Umeli records only.</li>
              <li>Your listing contact number will be hidden initially and revealed when someone selects Contact listing agent.</li>
              <li>You may not have a title deed or formal street address.</li>
              <li>No seller can approve their own listing.</li>
            </ul>
            <p><strong>Umeli does not certify identity, ownership, land rights or authority to advertise. Buyers and tenants must conduct their own due diligence before entering an agreement or making payment.</strong></p>
          </aside>
        </div>
      </section>
      <section className="section">
        <div className="shell narrow">
          <h2>Local area information (optional)</h2>
          <p>Providing additional local information can improve the credibility and discoverability of your listing and help people familiar with the community identify the area.</p>
          <ul>
            <li>Chief (Hosi, Kgosi or Inkosi) and induna or headman</li>
            <li>Traditional authority and municipal area, where known</li>
            <li>Locally recognised area, section or ward name</li>
            <li>Alternative or historical village name and nearby public landmark</li>
            <li>Road surface, vehicle access and seasonal conditions</li>
          </ul>
          <p>Local names need not appear in an official directory. All these details are optional and will be labelled as supplied by the listing agent. Naming an authority does not imply verification, approval or endorsement. Do not include private contact details or identity numbers in these descriptions.</p>
        </div>
      </section>
    </PageShell>
  );
}
