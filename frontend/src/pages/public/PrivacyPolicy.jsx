import React from 'react';

const sections = [
  ['1. Introduction', <>Student Bazaar is a student-focused digital platform that provides access to academic resources, semester projects, learning materials, presentations and custom project services.<br /><br />We respect the privacy of our users and aim to handle personal information responsibly. This Privacy Policy explains what information we collect, how we use it, how it may be shared and how users can contact us regarding their personal information.<br /><br />By using Student Bazaar, you acknowledge this Privacy Policy.</>],
  ['2. Information We Collect', <>
    <p>Depending on how you use our platform, we may collect:</p>
    <h3 className="mt-4 font-bold text-slate-900">Account Information</h3>
    <ul className="mt-2 list-disc space-y-1 pl-5"><li>Name or username.</li><li>Email address.</li><li>Password credentials handled through our authentication system.</li><li>Profile information provided by you.</li></ul>
    <h3 className="mt-4 font-bold text-slate-900">Order Information</h3>
    <ul className="mt-2 list-disc space-y-1 pl-5"><li>Order ID.</li><li>Purchased resources.</li><li>Order history.</li><li>Order status.</li><li>Relevant transaction information.</li></ul>
    <h3 className="mt-4 font-bold text-slate-900">Payment Information</h3>
    <ul className="mt-2 list-disc space-y-1 pl-5"><li>Transaction ID.</li><li>Payment method.</li><li>Payment confirmation details.</li><li>Payment proof screenshots uploaded by users.</li></ul>
    <p className="mt-3">Student Bazaar does not intend to collect or store banking passwords, PINs, OTPs or complete payment account credentials.</p>
    <h3 className="mt-4 font-bold text-slate-900">Uploaded Files</h3>
    <p className="mt-2">We may collect files you voluntarily upload, including assignment briefs, project requirements, PDFs, images, payment proof screenshots and other files relevant to your order or custom project request.</p>
    <h3 className="mt-4 font-bold text-slate-900">Technical Information</h3>
    <p className="mt-2">We may collect technical information such as browser type, device information, IP address, server logs and usage data where applicable.</p>
  </>],
  ['3. How We Use Your Information', <><p>We may use collected information to:</p><ul className="mt-2 list-disc space-y-1 pl-5"><li>Create and manage user accounts.</li><li>Process orders.</li><li>Verify manual payments.</li><li>Provide access to purchased resources.</li><li>Review custom project requests.</li><li>Communicate order status.</li><li>Send order-related email notifications.</li><li>Respond to support requests.</li><li>Improve platform functionality.</li><li>Prevent fraud, abuse and unauthorized access.</li><li>Maintain platform security.</li><li>Meet applicable legal obligations.</li></ul></>],
  ['4. Payment Verification', <>Student Bazaar may require users to upload transaction screenshots or provide transaction details for manual payment verification.<br /><br />These records may be reviewed by authorized administrators to verify payments, resolve payment disputes and process orders.<br /><br />Users should avoid uploading unnecessary personal or financial information.</>],
  ['5. Data Sharing', <>We do not intend to sell users' personal information.<br /><br />Information may be processed or shared with service providers necessary to operate the platform, including hosting providers, database providers, storage providers, email services and technical infrastructure providers.<br /><br />Information may also be disclosed when required by applicable law or when reasonably necessary to protect the platform, users or legal rights.</>],
  ['6. Data Storage and Security', <>Student Bazaar uses digital infrastructure and security measures intended to protect user information against unauthorized access, misuse, loss or disclosure.<br /><br />However, no internet-based platform or storage system can guarantee absolute security.<br /><br />Users are responsible for maintaining the confidentiality of their account credentials and reporting suspicious account activity.</>],
  ['7. Data Retention', <>We retain information for as long as reasonably necessary for platform operations, account management, order records, payment verification, dispute resolution, security and applicable legal obligations.<br /><br />Retention periods may vary depending on the type of information and its purpose.</>],
  ['8. User Privacy Requests', <>Users may contact Student Bazaar to request access to, correction of or deletion of their personal information, subject to applicable legal obligations and legitimate record-retention requirements.<br /><br />Some information may need to be retained for financial records, security, dispute resolution or other lawful purposes.</>],
  ['9. Cookies and Technical Technologies', <>Student Bazaar may use cookies, session technologies or similar mechanisms to support authentication, functionality, security and user experience.<br /><br />If analytics or additional tracking technologies are used, their use should be disclosed appropriately.</>],
  ['10. Third-Party Services', <>Student Bazaar may rely on third-party services to operate its platform. These services may process information according to their own privacy policies and applicable terms.<br /><br />Users should review the privacy policies of relevant third-party services when appropriate.</>],
  ['11. Children\'s Privacy', <>Student Bazaar is intended for users capable of using the platform in accordance with applicable laws and its terms.<br /><br />We do not knowingly seek to collect personal information from children in violation of applicable laws.</>],
  ['12. Changes to This Policy', <>We may update this Privacy Policy as the platform evolves. Updated policies will be published on Student Bazaar with a revised date.</>],
  ['13. Contact Us', <><p>For privacy-related questions or requests, contact:</p><p className="mt-3"><strong>Student Bazaar</strong><br />Email: <a href="mailto:studentbazaar.pk@gmail.com" className="font-semibold text-navy-mid hover:underline">studentbazaar.pk@gmail.com</a><br />Website: <a href="/" className="font-semibold text-navy-mid hover:underline">StudentBazaar</a></p></>]
];

export const PrivacyPolicy = () => (
  <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
    <header className="space-y-3 border-b border-slate-200 pb-6">
      <span className="inline-flex rounded-full border border-gold-soft bg-ivory px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-mid">Legal</span>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Student Bazaar Privacy Policy</h1>
      <p className="text-xs font-semibold text-slate-500">Last Updated: November 30, 2026</p>
    </header>
    <div className="space-y-4 text-sm leading-relaxed text-slate-600">
      {sections.map(([heading, content]) => (
        <section key={heading} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
          <h2 className="mb-3 text-lg font-bold text-slate-900">{heading}</h2>
          {content}
        </section>
      ))}
    </div>
  </main>
);

export default PrivacyPolicy;
