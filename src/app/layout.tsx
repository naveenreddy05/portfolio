import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/common/header';
import Footer from '@/components/common/footer';

export const metadata: Metadata = {
  title: 'Naveen Reddy | Cybersecurity & Cloud Engineer',
  description:
    'Personal portfolio of Naveen Reddy, a Cybersecurity Engineer passionate about cloud security, detection engineering, and technical writing.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn(
          'font-body antialiased',
          'bg-gradient-to-b from-[#0B021B] to-[#18023A]'
        )}
      >
        <div className="relative min-h-screen">
          <div className="absolute top-0 left-0 w-full h-[400px] bg-gradient-to-b from-primary/10 via-transparent to-transparent -z-10"></div>
          <Header />
          <main className="container mx-auto px-4">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
