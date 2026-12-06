import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'] });

export const metadata = {
  title: 'PriBot · Talk to Priyanka',
  description: "Call Priyanka Silveri's AI voice agent. Ask about her work, projects and skills, and hear the answers in her own voice."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
