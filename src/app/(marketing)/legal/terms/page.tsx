import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - SecureEscrow',
  description: 'Terms of Service for using SecureEscrow platform.',
};

export default function TermsOfServicePage() {
  return (
    <main className="bg-light min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-dark mb-8">Terms of Service</h1>
        <div className="text-text-muted space-y-8">
          {/* Illustrative Legal Language */}
          
          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">1. Acceptance of Terms</h2>
            <p className="mb-4">By accessing or using the SecureEscrow platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p>
            <p>These terms govern your use of the website, software, and services provided by SecureEscrow. We reserve the right to update these terms at any time without prior notice.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">2. Description of Service</h2>
            <p className="mb-4">SecureEscrow provides a digital escrow service that facilitates safe transactions between buyers and sellers by holding funds in a secure account until both parties fulfill their obligations.</p>
            <p>We act solely as a trusted third party. We do not represent either the buyer or the seller, and we do not guarantee the quality, safety, or legality of the underlying goods or services.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">3. User Accounts</h2>
            <p className="mb-4">To use our services, you must create an account and provide accurate, current, and complete information. You are responsible for maintaining the confidentiality of your account credentials.</p>
            <p>SecureEscrow reserves the right to suspend or terminate accounts that violate these terms, engage in fraudulent activity, or pose a security risk to the platform.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">4. Escrow Transaction Process</h2>
            <p className="mb-4">Once an escrow transaction is initiated, the buyer must deposit the agreed-upon funds into the SecureEscrow account. The seller is then notified to deliver the goods or services.</p>
            <p>Funds will only be released to the seller upon the buyer's confirmation of receipt and satisfaction, or upon expiration of the inspection period as defined in the transaction agreement.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">5. Fees and Payment</h2>
            <p className="mb-4">Users agree to pay all applicable fees for using the SecureEscrow service as outlined on our Pricing page. Fees are non-refundable unless otherwise stated.</p>
            <p>SecureEscrow may deduct its fees directly from the funds held in escrow before disbursing the remaining balance to the seller or refunding the buyer.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">6. Dispute Resolution</h2>
            <p className="mb-4">In the event of a dispute between the buyer and seller, SecureEscrow will hold the funds until the dispute is resolved through mutual agreement or binding arbitration.</p>
            <p>Users agree to cooperate with SecureEscrow's dispute resolution process and provide any necessary documentation or evidence requested by our team.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">7. Limitation of Liability</h2>
            <p className="mb-4">To the maximum extent permitted by law, SecureEscrow shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our services.</p>
            <p>Our total liability for any claim arising out of or relating to these terms or our services shall not exceed the amount of fees paid to SecureEscrow for the specific transaction in dispute.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">8. Governing Law</h2>
            <p className="mb-4">These terms shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law principles.</p>
            <p>Any legal action or proceeding arising out of or relating to these terms shall be brought exclusively in the state or federal courts located in New York, New York.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">9. Changes to Terms</h2>
            <p className="mb-4">We reserve the right to modify these Terms of Service at any time. We will notify users of any material changes by posting the updated terms on our website or sending an email notification.</p>
            <p>Your continued use of the platform after such changes constitutes your acceptance of the revised terms.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">10. Contact Information</h2>
            <p className="mb-4">If you have any questions or concerns about these Terms of Service, please contact us at legal@secureescrow.com.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
