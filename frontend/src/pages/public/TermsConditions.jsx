import React from 'react';

const Section = ({ title, children }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
    <h2 className="mb-3 text-lg font-bold text-slate-900">{title}</h2>
    <div className="text-sm leading-relaxed text-slate-600">{children}</div>
  </section>
);

const BulletList = ({ children }) => <ul className="mt-2 list-disc space-y-1 pl-5">{children}</ul>;

export const TermsConditions = () => (
  <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
    <header className="space-y-3 border-b border-slate-200 pb-6">
      <span className="inline-flex rounded-full border border-gold-soft bg-ivory px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-mid">Legal</span>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Student Bazaar Terms &amp; Conditions</h1>
      <p className="text-xs font-semibold text-slate-500">Last Updated: November 30, 2026</p>
    </header>

    <div className="space-y-4">
      <Section title="1. Introduction">
        <p>Welcome to Student Bazaar.</p><p className="mt-3">Student Bazaar is a digital marketplace designed to help students discover academic resources, project materials, presentations, learning resources and custom project services.</p><p className="mt-3">These Terms &amp; Conditions govern your use of our website and services.</p><p className="mt-3">By accessing or using Student Bazaar, you agree to these terms.</p>
      </Section>
      <Section title="2. Platform Services">
        <p>Student Bazaar may offer:</p><BulletList><li>Ready-made semester projects.</li><li>Academic notes and resources.</li><li>Project documentation.</li><li>PowerPoint presentations.</li><li>Digital files.</li><li>Custom project requests.</li><li>Other student-focused digital resources.</li></BulletList><p className="mt-3">Services and resources may change over time.</p>
      </Section>
      <Section title="3. User Accounts">
        <p>Users may be required to create an account to access certain platform features.</p><p className="mt-3">You agree to:</p><BulletList><li>Provide accurate information.</li><li>Maintain the confidentiality of your account credentials.</li><li>Avoid sharing your account with unauthorized individuals.</li><li>Notify us of suspected unauthorized access.</li><li>Avoid creating accounts for fraudulent or abusive purposes.</li></BulletList><p className="mt-3">Student Bazaar may restrict accounts that violate these terms or pose a security risk.</p>
      </Section>
      <Section title="4. Orders and Purchases"><p>Users may browse resources, review product details and place orders through the platform.</p><p className="mt-3">Before placing an order, users should review the resource description, included files, price and applicable delivery conditions.</p><p className="mt-3">Order processing may require payment verification.</p></Section>
      <Section title="5. Payments"><p>Student Bazaar may support payment methods such as Easypaisa, JazzCash and 1Bill, subject to availability and the instructions provided at the time of purchase.</p><p className="mt-3">Payments may be manually verified by authorized administrators.</p><p className="mt-3">An order is not considered payment-confirmed merely because a user uploads a screenshot. Confirmation is subject to verification.</p></Section>
      <Section title="6. Digital Resources"><p>Purchased digital resources may include project ZIP files, source code, documentation, presentations and other files described in the product listing.</p><p className="mt-3">The exact contents depend on the specific resource purchased.</p><p className="mt-3">Users may not claim that resources contain items that were not included in the product description.</p></Section>
      <Section title="7. Custom Project Requests"><p>Users may submit custom project requirements for review.</p><p className="mt-3">Submission does not guarantee approval, development, pricing or delivery.</p><p className="mt-3">Approved requests may involve agreed scope, deadlines, payment milestones and deliverables.</p><p className="mt-3">Custom project terms may be agreed upon before development begins.</p></Section>
      <Section title="8. Acceptable Use"><p>Users agree not to:</p><BulletList><li>Use the platform for unlawful purposes.</li><li>Attempt unauthorized access.</li><li>Exploit security vulnerabilities.</li><li>Upload malicious files.</li><li>Interfere with platform functionality.</li><li>Misuse payment verification.</li><li>Engage in fraudulent activities.</li><li>Copy, redistribute or resell resources without authorization.</li><li>Violate intellectual property rights.</li><li>Misrepresent academic work as their own where prohibited by their institution.</li></BulletList></Section>
      <Section title="9. Intellectual Property"><p>The platform&apos;s branding, website design, software and original content may be protected by intellectual property laws.</p><p className="mt-3">The rights to third-party project materials, source code and uploaded content remain subject to the rights of their respective owners.</p><p className="mt-3">Purchasing a resource does not automatically transfer ownership of all intellectual property associated with that resource.</p><p className="mt-3">Users must comply with applicable licenses, permissions and usage restrictions.</p></Section>
      <Section title="10. Academic Responsibility"><p>Student Bazaar provides academic resources intended to support learning, understanding and project development.</p><p className="mt-3">Users are responsible for following their institution&apos;s academic rules, plagiarism policies, citation requirements and assignment requirements.</p></Section>
      <Section title="11. Platform Availability"><p>We aim to maintain reliable platform availability but cannot guarantee uninterrupted access.</p><p className="mt-3">Maintenance, hosting issues, technical failures, security incidents or other circumstances may affect availability.</p></Section>
      <Section title="12. Limitation of Responsibility"><p>To the extent permitted by applicable law, Student Bazaar is not responsible for misuse of resources, unauthorized academic submissions, third-party service disruptions or losses arising from circumstances beyond our reasonable control.</p><p className="mt-3">Nothing in these terms excludes rights or liabilities that cannot legally be excluded.</p></Section>
      <Section title="13. Account Restrictions"><p>Student Bazaar may restrict or suspend accounts for fraud, abuse, security violations or serious breaches of these terms, subject to applicable law and appropriate review.</p></Section>
      <Section title="14. Changes to Terms"><p>We may update these Terms &amp; Conditions from time to time.</p><p className="mt-3">Updated terms will be published on the platform.</p></Section>
      <Section title="15. Contact"><p><strong>Student Bazaar</strong><br />Email: <a href="mailto:studentbazaar.pk@gmail.com" className="font-semibold text-navy-mid hover:underline">studentbazaar.pk@gmail.com</a><br />Website: <a href="/" className="font-semibold text-navy-mid hover:underline">StudentBazaar</a></p></Section>
    </div>
  </main>
);

export default TermsConditions;
