import type { Metadata } from 'next';
import { Inter, Geist } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { VerificationModal } from '@/components/verification/VerificationModal';
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    template: 'SecureEscrow | %s',
    default: 'SecureEscrow | Trusted Escrow Services',
  },
  description: 'Secure, reliable, and transparent escrow services for all your transaction needs.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)} suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0052FF" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "SecureEscrow",
              "url": "https://www.secureescrow.com",
              "logo": "https://www.secureescrow.com/logo.png",
              "description": "Secure, reliable, and transparent escrow services for all your transaction needs."
            })
          }}
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen bg-light ">
        <Providers>
          {children}
          {/* <VerificationModal /> */}
        </Providers>
      </body>
    </html>
  );
}
