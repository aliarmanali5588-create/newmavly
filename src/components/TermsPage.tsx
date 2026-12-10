import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';

interface TermsPageProps {
  onNavigateHome: () => void;
}

const TERMS_SECTIONS = [
  {
    title: '1. Acceptance of these terms',
    paragraphs: [
      'These Terms and Conditions describe the terms for accessing and using Mavly. By using the service or creating an account, you agree to these Terms. If you do not agree, do not use Mavly.',
      'The Mavly service operator’s legal name has not been verified for this document and must be added before these Terms are treated as a final agreement: [Legal entity or operator name to be provided].',
    ],
  },
  {
    title: '2. Account registration',
    paragraphs: [
      'Some Mavly features require an account. Sign-in is offered through the authentication options shown in the product, which currently include Google and GitHub. You are responsible for providing accurate information, protecting access to your account, and activity performed through it.',
      'The login page requires users to confirm that they are at least 18 years old before signing in. Do not create an account or use the service if you cannot meet that requirement.',
    ],
  },
  {
    title: '3. Your responsibilities',
    paragraphs: [
      'Use Mavly lawfully and responsibly. You are responsible for the instructions, files, text, and other material you submit, and for reviewing any work produced with the service before using or publishing it.',
      'Do not submit material unless you have the rights and permissions needed to use it. Keep your account credentials secure and promptly address any suspected unauthorized access.',
    ],
  },
  {
    title: '4. AI-generated websites',
    paragraphs: [
      'Mavly can use AI-assisted tools to create or edit website concepts, code, text, and other outputs from your instructions. Outputs may be incomplete, inaccurate, similar to other outputs, or unsuitable for your needs.',
      'Review and test generated websites before relying on them or making them public. You are responsible for checking facts, functionality, security, accessibility, and any legal requirements relevant to your use.',
    ],
  },
  {
    title: '5. Intellectual property',
    paragraphs: [
      'Mavly and its licensors retain their rights in the Mavly service, including its software, branding, and materials. These Terms do not transfer ownership of those rights to you.',
      'You remain responsible for materials you provide and for respecting third-party rights. The ownership and permitted use of AI-generated outputs, and any license needed to operate the service, require confirmation in the final terms: [Output ownership and applicable licenses to be confirmed].',
    ],
  },
  {
    title: '6. Subscriptions and payments',
    paragraphs: [
      'If paid plans or purchases are offered to you, the applicable plan description, price, billing interval, and purchase conditions will be shown before you complete a transaction. Review those details before purchasing.',
      'Specific renewal, cancellation, refund, tax, and payment-processing terms have not been verified for this document and must be supplied before paid use: [Payment terms and processor details to be provided].',
    ],
  },
  {
    title: '7. Credits and usage limits',
    paragraphs: [
      'Some features may be subject to credits, usage limits, or plan-based availability. Where applicable, the product will show the relevant allowance or limit. Do not assume that usage is unlimited or that unused credits carry over.',
      'The rules for credit expiry, adjustments, and additional usage have not been confirmed: [Credit and usage rules to be provided where applicable].',
    ],
  },
  {
    title: '8. Prohibited activities',
    paragraphs: [
      'Do not use Mavly to break the law, infringe another person’s rights, distribute malicious code, attempt unauthorized access, interfere with the service, or circumvent applicable account, plan, or usage restrictions.',
      'Do not use generated material in a way that is deceptive, harmful, or unlawful. You remain responsible for how you use and publish your projects.',
    ],
  },
  {
    title: '9. Service availability',
    paragraphs: [
      'Features may change over time and may depend on third-party services. Mavly’s availability, performance, and integrations are not guaranteed by this draft. No service-level commitment is made here.',
    ],
  },
  {
    title: '10. Account suspension or termination',
    paragraphs: [
      'Access may be restricted or an account may be suspended or terminated where necessary to address suspected misuse, security concerns, legal requirements, or a material breach of these Terms. Applicable notice, review, and data-handling procedures must be confirmed in the final terms: [Suspension and termination procedures to be provided].',
    ],
  },
  {
    title: '11. Disclaimers',
    paragraphs: [
      'To the extent permitted by applicable law, the service and its generated outputs are provided without a promise that they will be uninterrupted, error-free, accurate, secure, or fit for a particular purpose. This section does not limit rights that cannot be excluded under applicable law.',
    ],
  },
  {
    title: '12. Limitation of liability',
    paragraphs: [
      'Any limits or exclusions of liability must comply with applicable law and be reviewed for the Mavly service operator’s jurisdiction. The governing jurisdiction, liability cap, and related exceptions have not been confirmed: [Liability terms and governing jurisdiction to be provided].',
    ],
  },
  {
    title: '13. Changes to these terms',
    paragraphs: [
      'These Terms may need to be updated as the service changes or to reflect legal requirements. The final terms should explain how material changes will be communicated and when they take effect: [Change-notice process to be confirmed]. Continued use after an update will be governed by the applicable final terms, subject to required notice and consent.',
    ],
  },
  {
    title: '14. Contact information',
    paragraphs: [
      'For questions about these Terms, use the verified contact channel that Mavly publishes here: [Legal or support contact details to be provided]. No legal address or contact details have been verified for this document.',
    ],
  },
];

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigateHome }) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Terms and Conditions — Mavly';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-[100dvh] w-full bg-[var(--color-background)] text-[var(--color-text-primary)]">
      <header className="mx-auto max-w-[820px] px-5 pt-7 sm:px-10 sm:pt-10">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onNavigateHome();
          }}
          className="inline-flex items-center gap-2 text-[14px] font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/30"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          Back to home
        </a>
      </header>

      <main className="mx-auto max-w-[820px] px-5 pb-16 pt-12 sm:px-10 sm:pb-24 sm:pt-16">
        <div className="mb-8">
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-[var(--color-accent)]">
            Mavly · Legal
          </p>
          <h1 className="mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-[var(--color-text-primary)]">
            Terms and Conditions
          </h1>
          <p className="mt-4 text-[15px] leading-[1.7] text-[var(--color-text-secondary)]">
            Draft for review. This page outlines topics relevant to using
            Mavly; bracketed items require verified details before these Terms
            are treated as final.
          </p>
        </div>

        <article className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-9">
          <div className="max-w-[70ch] space-y-9">
            {TERMS_SECTIONS.map((section) => (
              <section key={section.title}>
                <h2 className="text-[18px] font-semibold leading-[1.35] tracking-[-0.015em] text-[var(--color-text-primary)]">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-[14.5px] leading-[1.75] text-[var(--color-text-secondary)]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
};
