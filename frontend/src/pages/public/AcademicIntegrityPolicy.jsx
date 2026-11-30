import React from 'react';

const Section = ({ title, children }) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
    <h2 className="mb-3 text-lg font-bold text-slate-900">{title}</h2>
    <div className="text-sm leading-relaxed text-slate-600">{children}</div>
  </section>
);
const BulletList = ({ children }) => <ul className="mt-2 list-disc space-y-1 pl-5">{children}</ul>;

export const AcademicIntegrityPolicy = () => (
  <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
    <header className="space-y-3 border-b border-slate-200 pb-6">
      <span className="inline-flex rounded-full border border-gold-soft bg-ivory px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-mid">Payments &amp; Services</span>
      <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Student Bazaar Academic Integrity Policy</h1>
      <p className="text-xs font-semibold text-slate-500">Last Updated: November 30, 2026</p>
    </header>
    <div className="space-y-4">
      <Section title="1. Purpose"><p>Student Bazaar provides academic resources, semester projects, documentation, presentations, learning materials and project-related services intended to support learning and technical development.</p><p className="mt-3">We encourage responsible, ethical and transparent use of academic resources.</p></Section>
      <Section title="2. Educational Use"><p>Resources available on Student Bazaar may be used for:</p><BulletList><li>Learning programming concepts.</li><li>Understanding software architecture.</li><li>Studying project structures.</li><li>Exploring documentation techniques.</li><li>Practicing development skills.</li><li>Preparing for presentations and project discussions.</li><li>Understanding implementation approaches.</li><li>Learning from examples.</li></BulletList></Section>
      <Section title="3. Responsible Use of Resources"><p>Users are responsible for ensuring their use of resources complies with the academic rules of their university, college or institution.</p><p className="mt-3">Users should not present copied work, purchased projects or third-party materials as their own original work when doing so violates institutional rules.</p></Section>
      <Section title="4. Plagiarism"><p>Users must respect academic integrity requirements and avoid plagiarism, unauthorized copying or dishonest academic submissions.</p><p className="mt-3">Resources should be appropriately cited, adapted or acknowledged where required by academic rules.</p></Section>
      <Section title="5. Custom Projects"><p>Custom project services are intended to support legitimate learning, development practice, project exploration and other permitted uses.</p><p className="mt-3">Users are responsible for understanding and complying with the rules governing their assignments and academic submissions.</p></Section>
      <Section title="6. Intellectual Property"><p>Users should respect copyrights, licenses, ownership rights and other intellectual property protections.</p><p className="mt-3">Resources may include third-party materials subject to additional restrictions.</p><p className="mt-3">Purchasing a resource does not automatically grant permission to redistribute, resell or claim ownership of third-party content.</p></Section>
      <Section title="7. Reporting Concerns"><p>Users may report resources or activities they believe violate academic integrity requirements, copyright protections or platform rules.</p><p className="mt-3">Reports may be reviewed by Student Bazaar.</p></Section>
      <Section title="8. Platform Responsibility"><p>Student Bazaar aims to provide resources in a manner that supports educational use and responsible learning.</p><p className="mt-3">We may review reported content and take appropriate action where necessary.</p></Section>
      <Section title="9. Contact"><p><strong>Student Bazaar</strong><br />Email: <a href="mailto:studentbazaar.pk@gmail.com" className="font-semibold text-navy-mid hover:underline">studentbazaar.pk@gmail.com</a><br />Website: <a href="/" className="font-semibold text-navy-mid hover:underline">StudentBazaar</a></p></Section>
    </div>
  </main>
);

export default AcademicIntegrityPolicy;
