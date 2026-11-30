import React from 'react';

const Section = ({ title, children }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
    <h2 className="mb-3 text-lg font-bold text-slate-900">{title}</h2>
    <div className="text-sm leading-relaxed text-slate-600">{children}</div>
  </section>
);
const BulletList = ({ children }) => <ul className="mt-2 list-disc space-y-1 pl-5">{children}</ul>;

export const PaymentPolicy = () => (
  <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
    <header className="space-y-3 border-b border-slate-200 pb-6">
      <span className="inline-flex rounded-full border border-gold-soft bg-ivory px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-mid">Payments &amp; Services</span>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Student Bazaar Payment &amp; Verification Policy</h1>
      <p className="text-xs font-semibold text-slate-500">Last Updated: November 30, 2026</p>
    </header>
    <div className="space-y-4">
      <Section title="1. Introduction"><p>Student Bazaar may offer manual payment options for purchasing academic resources and requesting custom projects.</p><p className="mt-3">This policy explains payment submission, proof uploads, verification, payment status and related responsibilities.</p></Section>
      <Section title="2. Supported Payment Methods"><p>Depending on availability, users may be instructed to pay using:</p><BulletList><li>Easypaisa.</li><li>JazzCash.</li><li>1Bill.</li><li>Other payment methods officially announced by Student Bazaar.</li></BulletList><p className="mt-3">Users should follow the payment instructions displayed on the platform or provided through an authorized communication channel.</p></Section>
      <Section title="3. Payment Instructions"><p>Before making a payment, users should:</p><BulletList><li>Confirm the correct order ID.</li><li>Confirm the payment amount.</li><li>Verify the payment instructions.</li><li>Use the correct recipient or payment reference.</li><li>Keep their transaction receipt.</li></BulletList><p className="mt-3">Users should not make payments to unofficial accounts or individuals claiming to represent Student Bazaar.</p></Section>
      <Section title="4. Payment Proof Submission"><p>After making a manual payment, users may be required to submit:</p><BulletList><li>Transaction ID.</li><li>Payment method.</li><li>Payment amount.</li><li>Payment screenshot.</li><li>Order ID.</li></BulletList><p className="mt-3">Users should ensure the screenshot is readable and contains sufficient information for verification. Users should not upload unnecessary sensitive information.</p></Section>
      <Section title="5. Payment Verification"><p>Payment submissions are reviewed by authorized Student Bazaar administrators.</p><p className="mt-3">Verification may include reviewing transaction details, order information, amount and supporting proof.</p><p className="mt-3">Uploading payment proof does not automatically approve an order. Orders remain pending until the payment is verified and the appropriate status is updated.</p></Section>
      <Section title="6. Payment Status"><p>Orders may display statuses such as:</p><BulletList><li>Pending Payment.</li><li>Payment Submitted.</li><li>Under Verification.</li><li>Payment Approved.</li><li>Payment Rejected.</li><li>Processing.</li><li>Completed.</li><li>Cancelled.</li></BulletList><p className="mt-3">Actual status labels may vary depending on platform functionality.</p></Section>
      <Section title="7. Payment Rejection"><p>A payment may be rejected if:</p><BulletList><li>The screenshot is unreadable.</li><li>The transaction ID is incorrect.</li><li>The payment amount does not match the order.</li><li>Payment cannot be verified.</li><li>The proof is incomplete.</li><li>The submission appears fraudulent.</li><li>Another legitimate verification issue arises.</li></BulletList><p className="mt-3">Users may be asked to submit additional information or correct the payment submission.</p></Section>
      <Section title="8. Ready-Made Resource Orders"><p>For ready-made resources, download access may be provided after payment confirmation and order processing.</p><p className="mt-3">Payment approval does not necessarily mean a download link has already been generated.</p></Section>
      <Section title="9. Custom Project Payments"><p>Custom project requests may use a two-stage payment arrangement:</p><BulletList><li>50% advance payment after request approval and agreed pricing.</li><li>50% remaining payment upon completion and before final delivery, according to the agreed terms.</li></BulletList><p className="mt-3">Development may begin after the advance payment has been verified. Final delivery may be provided after the remaining payment is confirmed.</p><p className="mt-3">The agreed project scope, price and milestones should be documented before development begins.</p></Section>
      <Section title="10. Fraud and Payment Misuse"><p>Users must not:</p><BulletList><li>Submit fabricated payment screenshots.</li><li>Use fraudulent transaction details.</li><li>Manipulate payment statuses.</li><li>Attempt unauthorized payment approval.</li><li>Use another person&apos;s payment information without authorization.</li></BulletList><p className="mt-3">Student Bazaar may restrict accounts involved in payment fraud or misuse.</p></Section>
      <Section title="11. Payment Security"><p>Student Bazaar does not request users&apos; payment account PINs, passwords or OTPs as proof of payment.</p><p className="mt-3">Users should never share these credentials with platform administrators or support personnel.</p></Section>
      <Section title="12. Payment Disputes"><p>Users may contact support to resolve payment-related concerns.</p><p className="mt-3">Please provide your order ID, transaction ID and relevant information.</p></Section>
      <Section title="13. Contact"><p><strong>Student Bazaar</strong><br />Email: <a href="mailto:studentbazaar.pk@gmail.com" className="font-semibold text-navy-mid hover:underline">studentbazaar.pk@gmail.com</a><br />Website: <a href="/" className="font-semibold text-navy-mid hover:underline">StudentBazaar</a></p></Section>
    </div>
  </main>
);

export default PaymentPolicy;
