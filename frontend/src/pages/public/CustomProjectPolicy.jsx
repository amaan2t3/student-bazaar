import React from 'react';

const Section = ({ title, children }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
    <h2 className="mb-3 text-lg font-bold text-slate-900">{title}</h2>
    <div className="text-sm leading-relaxed text-slate-600">{children}</div>
  </section>
);
const BulletList = ({ children }) => <ul className="mt-2 list-disc space-y-1 pl-5">{children}</ul>;

export const CustomProjectPolicy = () => (
  <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
    <header className="space-y-3 border-b border-slate-200 pb-6">
      <span className="inline-flex rounded-full border border-gold-soft bg-ivory px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-mid">Payments &amp; Services</span>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Student Bazaar Custom Project Policy</h1>
      <p className="text-xs font-semibold text-slate-500">Last Updated: November 30, 2026</p>
    </header>
    <div className="space-y-4">
      <Section title="1. Introduction"><p>Student Bazaar may allow users to request customized academic, software or technology-related projects.</p><p className="mt-3">Custom projects are reviewed individually and may require agreed requirements, pricing, deadlines, milestones and deliverables.</p><p className="mt-3">Submitting a request does not guarantee approval.</p></Section>
      <Section title="2. Request Submission"><p>Users may submit a custom project request containing:</p><BulletList><li>Project title.</li><li>Detailed requirements.</li><li>Assignment brief or rubric.</li><li>Preferred technologies.</li><li>Budget.</li><li>Deadline.</li><li>Additional instructions.</li><li>Supporting files.</li></BulletList><p className="mt-3">Users should provide accurate and complete information.</p></Section>
      <Section title="3. Request Review"><p>Submitted requests may be reviewed by Student Bazaar administrators.</p><p className="mt-3">Requests may be approved, rejected or returned for clarification.</p><p className="mt-3">Approval may depend on feasibility, available resources, scope, timeline, budget and other relevant factors.</p></Section>
      <Section title="4. Approval or Rejection"><p>Users may receive an email notification regarding the request decision.</p><p className="mt-3">If rejected, the request may not proceed to development.</p><p className="mt-3">If approved, the user may receive agreed project terms, including:</p><BulletList><li>Project scope.</li><li>Price.</li><li>Delivery timeline.</li><li>Payment milestones.</li><li>Deliverables.</li><li>Applicable revision conditions.</li></BulletList><p className="mt-3">Approval of a request does not necessarily mean development has started.</p></Section>
      <Section title="5. Payment Structure"><p>Custom projects may use a two-stage payment structure.</p><h3 className="mt-4 font-bold text-slate-900">Stage 1 — 50% Advance Payment</h3><p className="mt-2">After request approval and agreement on project terms, the user pays 50% of the agreed project price.</p><p className="mt-2">Development may begin after the advance payment is verified.</p><h3 className="mt-4 font-bold text-slate-900">Stage 2 — Remaining 50%</h3><p className="mt-2">The remaining 50% is payable when the project is completed and ready for delivery, according to the agreed scope and acceptance criteria.</p><p className="mt-2">Final delivery may be provided after the remaining payment is confirmed.</p><p className="mt-3">The payment arrangement and conditions should be clearly communicated before development begins.</p></Section>
      <Section title="6. Development"><p>Development is based on the requirements agreed upon before work begins.</p><p className="mt-3">Users should provide all necessary requirements, supporting files and clarifications.</p><p className="mt-3">Material changes to the original scope may require:</p><BulletList><li>Additional charges.</li><li>Revised deadlines.</li><li>Updated deliverables.</li><li>Additional approval.</li></BulletList></Section>
      <Section title="7. Delivery"><p>After completion and confirmation of the final payment, agreed deliverables may include:</p><BulletList><li>Project source code.</li><li>ZIP package.</li><li>Documentation.</li><li>PowerPoint presentation.</li><li>Other agreed files.</li></BulletList><p className="mt-3">The final deliverables depend on the agreed project scope.</p></Section>
      <Section title="8. Revisions"><p>Revision conditions should be agreed upon before development begins.</p><p className="mt-3">Revisions may cover corrections or adjustments related to the agreed scope.</p><p className="mt-3">Additional functionality or significant changes may be treated as new requirements.</p></Section>
      <Section title="9. Cancellation"><p>Custom project cancellations are reviewed according to the development stage, agreed terms, work completed, costs incurred and applicable legal requirements.</p><p className="mt-3">Refund eligibility may depend on the circumstances.</p><p className="mt-3">Any cancellation fees or non-refundable amounts must be communicated and agreed upon where legally permitted.</p></Section>
      <Section title="10. Communication"><p>Users should communicate project-related information through the official platform or authorized communication channels.</p><p className="mt-3">Project updates, clarifications and milestone communications may be provided through email or the platform.</p></Section>
      <Section title="11. Academic Responsibility"><p>Custom project services are intended to support learning, practice, understanding and legitimate academic development.</p><p className="mt-3">Users must comply with their institution&apos;s academic integrity requirements.</p></Section>
      <Section title="12. Contact"><p><strong>Student Bazaar</strong><br />Email: <a href="mailto:studentbazaar.pk@gmail.com" className="font-semibold text-navy-mid hover:underline">studentbazaar.pk@gmail.com</a><br />Website: <a href="/" className="font-semibold text-navy-mid hover:underline">StudentBazaar</a></p></Section>
    </div>
  </main>
);

export default CustomProjectPolicy;
