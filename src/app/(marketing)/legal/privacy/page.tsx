import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - SecureEscrow',
  description: 'Privacy Policy and data handling practices for SecureEscrow.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-light min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-dark mb-8">Privacy Policy</h1>
        <div className="text-text-muted space-y-8">
          {/* Illustrative Privacy Policy Language */}
          
          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">1. Information We Collect</h2>
            <p className="mb-4">We collect information that you provide directly to us, such as your name, email address, phone number, and physical address when you create an account or contact our support team.</p>
            <p>We also collect transaction details, financial information necessary for processing payments, and identity verification documents required for compliance with anti-money laundering (AML) regulations.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">2. How We Use Information</h2>
            <p className="mb-4">The information we collect is used to facilitate escrow transactions, verify your identity, process payments, and communicate with you about your account and our services.</p>
            <p>We may also use your data to improve our platform, prevent fraud, enforce our Terms of Service, and comply with legal and regulatory obligations.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">3. Data Security</h2>
            <p className="mb-4">We implement industry-standard security measures, including encryption and access controls, to protect your personal information from unauthorized access, disclosure, or alteration.</p>
            <p>While we strive to protect your data, no method of transmission over the internet or electronic storage is completely secure, and we cannot guarantee absolute security.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">4. Cookies</h2>
            <p className="mb-4">SecureEscrow uses cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand user behavior.</p>
            <p>You can manage your cookie preferences through your browser settings, but disabling cookies may limit your ability to use certain features of our platform.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">5. Third-Party Services</h2>
            <p className="mb-4">We may share your information with trusted third-party service providers who assist us in operating our platform, conducting business, or servicing you.</p>
            <p>These third parties are bound by confidentiality agreements and are prohibited from using your personal information for any purpose other than providing services to SecureEscrow.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">6. Your Rights</h2>
            <p className="mb-4">Depending on your jurisdiction, you may have the right to access, correct, delete, or restrict the processing of your personal data.</p>
            <p>If you wish to exercise any of these rights, please contact our privacy team. We will respond to your request in accordance with applicable data protection laws.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">7. Data Retention</h2>
            <p className="mb-4">We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.</p>
            <p>When your data is no longer needed, we will securely delete or anonymize it.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">8. Changes to Policy</h2>
            <p className="mb-4">We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the new policy on our website and updating the effective date.</p>
            <p>We encourage you to review this policy periodically to stay informed about how we are protecting your information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-dark mb-4">9. Contact</h2>
            <p className="mb-4">If you have any questions or concerns about this Privacy Policy or our data practices, please contact our Data Protection Officer at privacy@secureescrow.com.</p>
          </section>
        </div>
      </div>
    </main>
  );
}
