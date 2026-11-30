import React from 'react';

const PAGE_CONTENT = {
  '/about-us': {
    eyebrow: 'About StudentBazaar',
    title: 'Helping students learn through practical computing projects',
    intro: 'StudentBazaar is a Pakistani academic project marketplace built to help students study real software architecture, documentation, databases, and delivery workflows.',
    sections: [
      ['Our mission', 'We connect students with verified project packages and learning resources that make difficult computing subjects easier to understand. Every package is presented as a learning reference and should be adapted with original work where university rules require it.'],
      ['What we provide', 'Students can explore ready-made projects, review package contents, submit manual payment proof, and download approved ZIP, presentation, and documentation files from one account.'],
      ['Built for students', 'Our platform supports Pakistani degree programs, local payment methods, student creators, and transparent project information so buyers can make informed decisions.']
    ]
  },
  '/faq': {
    eyebrow: 'Support', title: 'Frequently Asked Questions', intro: 'Find quick answers about projects, payments, approval, downloads, and academic use.',
    sections: [
      ['How do I buy a project?', 'Open a project, select Buy Now or add it to your cart, choose an admin payment method, and upload your payment receipt screenshot.'],
      ['When will I receive my files?', 'An administrator reviews your payment proof. Once approved, the ZIP and presentation files become available in My Downloads.'],
      ['Can I review a project?', 'Students with an approved purchase can leave one review per project and update it later.'],
      ['Need more help?', 'Use the Contact Us page to send a question to the StudentBazaar support team.']
    ]
  },
  '/report-content': {
    eyebrow: 'Support', title: 'Report Content', intro: 'Help us keep StudentBazaar accurate, respectful, and safe for students.',
    sections: [
      ['What can be reported?', 'Report copyright concerns, misleading project descriptions, broken files, inappropriate content, or material that appears to violate academic or platform policies.'],
      ['How to report', 'Send the project title or URL, a clear description of the issue, and any supporting evidence through the Contact Us page.'],
      ['Review process', 'Our team reviews reports and may request more information, correct a listing, restrict access, or remove content where appropriate.']
    ]
  },
  '/privacy-policy': {
    eyebrow: 'Legal', title: 'Privacy Policy', intro: 'This policy explains how StudentBazaar handles account, order, payment-proof, and support information.',
    sections: [
      ['Information we use', 'We use account details, profile information, order records, payment method details, uploaded payment proof, and support messages to operate the marketplace.'],
      ['How information is protected', 'Access is limited by account permissions and administrative controls. Payment proof is used only for order verification and platform support.'],
      ['Your choices', 'Contact us to request account assistance or ask questions about information associated with your account.']
    ]
  },
  '/terms-and-conditions': {
    eyebrow: 'Legal', title: 'Terms & Conditions', intro: 'By using StudentBazaar, you agree to use the platform lawfully and respectfully.',
    sections: [
      ['Account responsibility', 'Keep your login details secure and provide accurate profile information. You are responsible for activity performed through your account.'],
      ['Project use', 'Purchased packages are for authorized learning and personal use. Do not redistribute, resell, or claim another student’s work as your own.'],
      ['Platform decisions', 'StudentBazaar may review, update, restrict, or remove listings that violate these terms or applicable policies.']
    ]
  },
  '/refund-policy': {
    eyebrow: 'Legal', title: 'Refund Policy', intro: 'Because project packages are digital products, refund requests are reviewed carefully on a case-by-case basis.',
    sections: [
      ['Before approval', 'If your payment proof has not been approved, contact support promptly with your order details.'],
      ['File problems', 'Report missing, corrupted, or materially incorrect files through Contact Us so our team can investigate and provide a suitable resolution.'],
      ['Review outcome', 'Refunds or replacements depend on the evidence, order status, file condition, and the circumstances of the request.']
    ]
  },
  '/cookie-policy': {
    eyebrow: 'Legal', title: 'Cookie Policy', intro: 'StudentBazaar uses browser storage and similar technologies to keep the site functional.',
    sections: [
      ['Essential storage', 'Local browser storage may remember cart and wishlist selections so they remain available when you return.'],
      ['Account sessions', 'Authentication services use session information to keep protected pages and downloads secure.'],
      ['Managing storage', 'You can clear browser storage through your browser settings, but cart, wishlist, or session features may need to be restored.']
    ]
  },
  '/payment-policy': {
    eyebrow: 'Payments & Services', title: 'Payment Policy', intro: 'StudentBazaar currently uses manual payment verification through the payment methods shown at checkout.',
    sections: [
      ['Payment methods', 'Use the EasyPaisa, JazzCash, or 1Bill details displayed by the administrator at checkout.'],
      ['Payment proof', 'Upload a clear screenshot of your completed payment. Orders remain pending until an administrator reviews the proof.'],
      ['Approval', 'Do not share payment credentials or send money to unverified numbers. Contact support if the payment details shown at checkout are unclear.']
    ]
  },
  '/digital-delivery': {
    eyebrow: 'Payments & Services', title: 'Digital Delivery', intro: 'Approved digital purchases are delivered through the protected My Downloads section.',
    sections: [
      ['What you receive', 'Depending on the listing, delivery can include a project ZIP archive, PowerPoint presentation, documentation, and other listed resources.'],
      ['Access after approval', 'After an administrator approves your payment, sign in and open My Downloads to generate the available download links.'],
      ['Download issues', 'If a file is unavailable or a link fails, contact support with your order number and project title.']
    ]
  },
  '/custom-project-policy': {
    eyebrow: 'Payments & Services', title: 'Custom Project Policy', intro: 'Custom project requests are reviewed individually based on scope, deadline, feasibility, and available expertise.',
    sections: [
      ['Request details', 'Provide a clear description, technologies, academic context, deadline, and expected deliverables when submitting a request.'],
      ['Scope changes', 'Changes to an accepted scope may affect price, schedule, or delivery. Confirm major changes with the responsible administrator.'],
      ['Academic responsibility', 'Custom work is provided as a learning reference and must be used according to your institution’s academic integrity requirements.']
    ]
  }
};

export const SiteInformation = ({ path }) => {
  const page = PAGE_CONTENT[path] || PAGE_CONTENT['/about-us'];
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <header className="space-y-3">
        <span className="inline-flex rounded-full border border-gold-soft bg-ivory px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-mid">{page.eyebrow}</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">{page.title}</h1>
        <p className="text-sm sm:text-base leading-relaxed text-slate-600">{page.intro}</p>
      </header>
      <div className="space-y-4">
        {page.sections.map(([heading, body]) => (
          <section key={heading} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900">{heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
          </section>
        ))}
      </div>
    </main>
  );
};

export default SiteInformation;
