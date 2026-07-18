import { Metadata } from 'next';
import { ContactForm } from '@/components/sections/ContactForm';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Contact Us - SecureEscrow',
  description: 'Get in touch with our team for any inquiries or support.',
};

export default function ContactPage() {
  return (
    <main className="bg-light min-h-screen pb-24">
      <div className="bg-dark text-light py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-light">Get in touch with our team</h1>
        <p className="text-text-muted max-w-2xl mx-auto">We're here to help you with your secure transactions.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-6 text-dark">Send us a message</h2>
          <ContactForm />
        </div>
        <div className="space-y-6">
          <Card className="p-6 border-border shadow-sm">
            <h3 className="text-lg font-bold mb-4 text-dark">Contact Information</h3>
            <div className="space-y-4 text-text-muted">
              <p><strong className="text-dark">Email:</strong> support@secureescrow.com</p>
              <p><strong className="text-dark">Phone:</strong> +1 (888) 555-0123</p>
              <p><strong className="text-dark">Support hours:</strong> Monday-Friday, 9am-6pm EST</p>
              <p><strong className="text-dark">Office:</strong> 123 Financial District, Suite 400, New York, NY 10004</p>
            </div>
            <div className="mt-6">
              <Button variant="outline" className="w-full">Start a Live Chat</Button>
            </div>
          </Card>
          
          <div className="bg-dark/5 border border-border rounded-xl h-64 flex items-center justify-center">
            <span className="text-text-muted font-medium">Map Coming Soon</span>
          </div>
        </div>
      </div>
    </main>
  );
}
