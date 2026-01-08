import type { Metadata } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import './globals.css';

// Body font - friendly and readable
const dmSans = DM_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-dm-sans',
  weight: ['400', '500', '600', '700'],
});

// Headline font - warm Texas character
const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
  weight: ['700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'ServiceAgent | Custom AI Agent Systems for Mid-Market Operations',
  description: 'We build AI agents that run your operations. Custom AI agent systems for hiring, ops, compliance, and communication. Working systems in weeks, not months.',
  keywords: 'AI agents, automation, operations, hiring automation, compliance, senior living, healthcare, real estate, financial services',
  authors: [{ name: 'ServiceAgent' }],
  openGraph: {
    title: 'ServiceAgent | Custom AI Agent Systems for Mid-Market Operations',
    description: 'We build AI agents that run your operations. Custom AI agent systems for hiring, ops, compliance, and communication.',
    url: 'https://serviceagent.dev',
    siteName: 'ServiceAgent',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ServiceAgent | Custom AI Agent Systems',
    description: 'We build AI agents that run your operations. Working systems in weeks.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${dmSans.variable} ${fraunces.variable}`}>
      <body className={`${dmSans.className} bg-off-white text-text-body antialiased`}>
        {children}
      </body>
    </html>
  );
}
