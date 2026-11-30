import React from 'react';

const Section = ({ title, children }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
    <h2 className="mb-3 text-lg font-bold text-slate-900">{title}</h2>
    <div className="text-sm leading-relaxed text-slate-600">{children}</div>
  </section>
);

const BulletList = ({ children }) => <ul className="mt-2 list-disc space-y-1 pl-5">{children}</ul>;

export const RefundPolicy = () => (
  <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
    <header className="space-y-3 border-b border-slate-200 pb-6">
      <span className="inline-flex rounded-full border border-gold-soft bg-ivory px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-mid">Legal</span>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Student Bazaar Refund &amp; Cancellation Policy</h1>
      <p className="text-xs font-semibold text-slate-500">Last Updated: November 30, 2026</p>
    </header>

    <div className="space-y-4">
      <Section title="1. Introduction"><p>This Refund &amp; Cancellation Policy explains the conditions under which refunds, cancellations and payment-related resolutions may be considered for Student Bazaar orders.</p><p className="mt-3">Because Student Bazaar provides digital resources and custom project services, refund eligibility may depend on the nature of the purchase and the stage of delivery or development.</p></Section>
      <Section title="2. Ready-Made Digital Resources"><p>Ready-made projects, digital files, documentation and presentations may be delivered electronically.</p><p className="mt-3">Refund requests for digital resources may be considered when:</p><BulletList><li>The purchased resource was not delivered after confirmed payment.</li><li>The download link is broken or inaccessible and the issue cannot reasonably be resolved.</li><li>The delivered files materially differ from the product description.</li><li>A duplicate payment or duplicate order was confirmed.</li><li>Another valid reason exists under applicable law or our review.</li></BulletList><p className="mt-3">Refunds may not be available simply because a user changed their mind after successfully accessing or downloading the digital resource, subject to applicable consumer rights.</p></Section>
      <Section title="3. Technical Delivery Issues"><p>If a user experiences problems accessing a purchased resource, they should contact support.</p><p className="mt-3">We may attempt to resolve the issue by:</p><BulletList><li>Providing a replacement download link.</li><li>Restoring download access.</li><li>Correcting a file issue.</li><li>Providing the missing resource.</li><li>Offering another appropriate resolution.</li></BulletList><p className="mt-3">If the issue cannot reasonably be resolved, a refund may be considered.</p></Section>
      <Section title="4. Custom Project Requests"><p>Custom project requests may involve project-specific requirements, developer allocation and development work.</p><p className="mt-3">Before development begins, the scope, price, deadline, payment milestones and deliverables should be agreed upon.</p><p className="mt-3">If a custom project request is rejected, the user is not required to make an advance payment for that rejected request.</p></Section>
      <Section title="5. Custom Project Cancellation"><p>Cancellation requests for custom projects will be reviewed according to the development stage and the agreed terms.</p><p className="mt-3">Before development begins, cancellation may be considered subject to any agreed costs or obligations.</p><p className="mt-3">After development has begun, cancellation and refund decisions may consider:</p><BulletList><li>Work already completed.</li><li>Agreed milestones.</li><li>Costs incurred.</li><li>Scope changes.</li><li>Developer commitments.</li><li>The reason for cancellation.</li><li>Applicable legal requirements.</li></BulletList><p className="mt-3">Any non-refundable charges must be disclosed and agreed upon where legally permitted.</p></Section>
      <Section title="6. Custom Project Delivery Issues"><p>If a delivered custom project does not materially match the agreed requirements, the user should contact Student Bazaar and provide details of the issue.</p><p className="mt-3">We may review the requirements, delivery and evidence and, where appropriate, arrange corrections, revisions or another resolution.</p></Section>
      <Section title="7. Payment Errors"><p>If a user pays twice, submits an incorrect payment or encounters a payment processing issue, the user should contact support with their order ID and relevant transaction details.</p><p className="mt-3">We will review the payment records and determine an appropriate resolution.</p></Section>
      <Section title="8. Refund Processing"><p>Approved refunds will be processed through an appropriate payment method or mutually agreed method, subject to payment-provider limitations and applicable laws.</p><p className="mt-3">Processing times may vary depending on the payment provider and circumstances.</p></Section>
      <Section title="9. How to Request a Refund"><p>To request a refund:</p><ol className="mt-2 list-decimal space-y-1 pl-5"><li>Contact Student Bazaar support.</li><li>Provide your order ID.</li><li>Explain the reason for your request.</li><li>Provide relevant screenshots or evidence if needed.</li><li>Wait for review and response.</li></ol><p className="mt-4">Email: <a href="mailto:studentbazaar.pk@gmail.com" className="font-semibold text-navy-mid hover:underline">studentbazaar.pk@gmail.com</a></p></Section>
      <Section title="10. Review and Dispute Resolution"><p>Refund requests are reviewed individually.</p><p className="mt-3">Student Bazaar may request additional information to assess a request fairly.</p><p className="mt-3">Users may contact support if they disagree with an initial decision.</p></Section>
      <Section title="11. Applicable Rights"><p>Nothing in this policy is intended to limit consumer rights or legal protections that cannot be excluded under applicable law.</p></Section>
      <Section title="12. Contact"><p><strong>Student Bazaar</strong><br />Email: <a href="mailto:studentbazaar.pk@gmail.com" className="font-semibold text-navy-mid hover:underline">studentbazaar.pk@gmail.com</a><br />Website: <a href="/" className="font-semibold text-navy-mid hover:underline">StudentBazaar</a></p></Section>
    </div>
  </main>
);

export default RefundPolicy;
