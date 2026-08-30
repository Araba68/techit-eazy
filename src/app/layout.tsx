import './globals.css';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://techiteazy.org'),
  title: {
    default: 'TechIT Eazy | Hands-on EdTech for children and young people',
    template: '%s | TechIT Eazy',
  },
  description:
    'TechIT Eazy is a hands-on EdTech organization helping children and young people in underserved communities build practical digital and future-ready skills.',
  keywords: [
    'TechIT Eazy',
    'EdTech Kenya',
    'digital skills for children',
    'technology education Kenya',
    'coding for children Kenya',
    'robotics education Kenya',
    'digital literacy Kenya',
    'future skills for children',
    'hands-on technology education',
    'EdTech Mombasa',
  ],
  openGraph: {
    title: 'TechIT Eazy',
    description:
      'Building the skills to shape tomorrow through practical technology education.',
    url: 'https://techiteazy.org',
    siteName: 'TechIT Eazy',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechIT Eazy',
    description:
      'Hands-on EdTech helping children and young people build practical digital skills.',
  },
  alternates: {
    canonical: 'https://techiteazy.org',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-slate-50 text-slate-900 antialiased">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
