import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

const h2 = "mt-10 text-[1.3rem] font-bold text-text-primary first:mt-0";
const p = "mt-3 text-[0.95rem] leading-[1.7] text-text-muted";
const a = "text-teal underline decoration-teal-dim underline-offset-2 hover:text-text-primary";

export const metadata: Metadata = {
  title: "Terms of Service | Study Brew",
  description: "The rules for using Study Brew, its plans and payments.",
};

export default function TermsOfServicePage() {
  return (
    <LegalLayout title="Terms of Service" lastUpdated="December 6, 2026">
      <p className="mb-6 text-[0.9rem] leading-[1.6] text-text-muted-2">
        These pages are in English for now. Translations are coming soon.
      </p>

      <p className={p}>
        These Terms of Service govern your use of Study Brew, the
        language-learning application available at{" "}
        <strong>app.studybrew.co</strong>. By creating an account, you
        agree to these terms.
      </p>

      <h2 className={h2}>Use of the Service</h2>
      <p className={p}>
        You may use Study Brew for personal and educational
        language-learning purposes. You agree not to use the service to
        store or distribute unlawful content, attempt to reverse-engineer
        the application, or interfere with its operation.
      </p>

      <h2 className={h2}>Your Content</h2>
      <p className={p}>
        You retain full ownership of all notebooks, docs, and words you
        create in Study Brew. We do not claim any rights to your content.
        You are responsible for the content you store in the service.
      </p>

      <h2 className={h2}>Account Termination</h2>
      <p className={p}>
        You may delete your account at any time. We reserve the right to
        suspend or terminate accounts that violate these terms.
      </p>

      <h2 className={h2}>Availability</h2>
      <p className={p}>
        We aim to provide a reliable service but do not guarantee
        uninterrupted availability. We are not liable for any loss of data
        or interruption of service.
      </p>

      <h2 className={h2}>Changes to These Terms</h2>
      <p className={p}>
        We may update these terms from time to time. Continued use of
        Study Brew after changes are posted constitutes acceptance of the
        updated terms.
      </p>

      <h2 id="payments" className={h2}>Plans and Payments</h2>
      <p className={p}>
        Study Brew has two plans: Free and Plus. A Tutor plan is coming
        later.
      </p>
      <p className={p}>
        Plus is a yearly subscription. It renews automatically each year
        until you cancel. You can cancel anytime in your account. Plus
        stays active until the end of the year you paid for, and then your
        account moves to Free. You keep all your notes and words.
      </p>
      <p className={p}>
        In mainland China, Plus is also available as a one-time payment
        for one year. This payment does not renew. In mainland China,
        Alipay and card can be used for both the yearly subscription and
        the one-year option.
      </p>
      <p className={p}>
        Lifetime Plus can be given through a code. It has no renewal and no
        payment.
      </p>
      <p className={p}>
        Payments are handled by Paddle (Paddle.com), our reseller and
        merchant of record. Paddle handles billing, taxes and invoices.
      </p>
      <p className={p}>
        Prices are shown in your local currency where available (USD, CNY
        or TWD) and include taxes where they apply.
      </p>

      <h2 id="refunds" className={h2}>Refunds</h2>
      <p className={p}>
        You can ask for a refund within 14 days of a payment, whether it is
        your first payment or a renewal. Email us at{" "}
        <a className={a} href="mailto:p@ryoka.xyz">p@ryoka.xyz</a>.
      </p>
      <p className={p}>
        Requests made after 14 days are looked at case by case.
      </p>

      <h2 className={h2}>Contact</h2>
      <p className={p}>
        Questions? Email us at{" "}
        <a className={a} href="mailto:p@ryoka.xyz">p@ryoka.xyz</a>.
      </p>
    </LegalLayout>
  );
}
