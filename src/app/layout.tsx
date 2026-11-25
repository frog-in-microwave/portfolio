import type { Metadata } from 'next';
import {
  Anton,
  Playfair_Display,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Yousef Abdallah • Full-Stack Web Developer & AI Engineer',
  description:
    'Portfolio of Yousef Abdallah — Computer Engineering student and Full-Stack Developer with hands-on experience in Next.js, React, React Native, Node.js, Express, PostgreSQL, Prisma, GCP Cloud Run, AWS, and Terraform.',
  keywords: [
    'Yousef Abdallah',
    'Full-Stack Developer',
    'AI Engineer',
    'Next.js',
    'React',
    'React Native',
    'TypeScript',
    'Node.js',
    'AWS',
    'GCP',
    'Terraform',
    'Prisma',
    'PostgreSQL',
    'Lebanon',
  ],
  authors: [{ name: 'Yousef Abdallah' }],
  openGraph: {
    title: 'Yousef Abdallah • Full-Stack Web Developer & AI Engineer',
    description:
      'Computer Engineering student and Full-Stack Developer crafting fast, scalable web & mobile platforms with React, Next.js, GCP, AWS, and PyTorch.',
    type: 'website',
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23DD411F' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='m18 16 4-4-4-4'/><path d='m6 8-4 4 4 4'/><path d='m14.5 4-5 16'/></svg>",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${anton.variable} ${playfair.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="bg-paper text-ink font-sans antialiased selection:bg-mustard selection:text-ink">
        {children}
      </body>
    </html>
  );
}
