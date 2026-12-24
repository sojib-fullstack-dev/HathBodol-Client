import PublicInfoPage from "@/components/layout/public-info-page";

export default function TermsPage() {
  return (
    <PublicInfoPage
      eyebrow="Terms & conditions"
      title="Use HathBodol thoughtfully."
      description="These plain-language guidelines describe expected marketplace behavior for this project."
    >
      <section>
        <h2 className="text-lg font-semibold text-foreground">Accounts and listings</h2>
        <p className="mt-2">
          Keep your account information accurate, protect your sign-in details, and
          publish only items you are authorized to offer. Listings must be truthful and
          comply with applicable law. Administrators may remove listings or restrict
          accounts that violate marketplace rules.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-foreground">Buying and selling</h2>
        <p className="mt-2">
          Review item details and coordinate responsibly with the other party. Do not
          claim that an order or payment is complete until the platform confirms it.
          Keep communication respectful and report suspicious activity.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-foreground">Reviews and privacy</h2>
        <p className="mt-2">
          Reviews should reflect a completed transaction and must not contain
          harassment, private information, or false claims. Share only the personal
          information needed to complete a transaction.
        </p>
      </section>
    </PublicInfoPage>
  );
}
