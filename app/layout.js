import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata = {
  title: 'Nuniyat Getamesay Demeke | Full-Stack Developer Portfolio',
  description: 'B.Sc. Information Systems student and Full-Stack Developer based in Addis Ababa, Ethiopia. Specializing in React, Next.js, Node.js, and clean software architecture.',
  keywords: ['Nuniyat Getamesay', 'Full-Stack Developer', 'Addis Ababa', 'Ethiopia', 'Next.js Portfolio', 'Information Systems AAU', 'React Developer'],
  authors: [{ name: 'Nuniyat Getamesay Demeke' }],
  creator: 'Nuniyat Getamesay Demeke',
  openGraph: {
    title: 'Nuniyat Getamesay Demeke | Full-Stack Developer Portfolio',
    description: 'B.Sc. Information Systems student and Full-Stack Developer based in Addis Ababa, Ethiopia. Specializing in React, Next.js, Node.js, and clean software architecture.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Nuniyat Getamesay Portfolio',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
