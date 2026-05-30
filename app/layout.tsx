import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Chenelle Mae Agustin | BSIT-2D',
  description: 'Full-Stack Developer specializing in React, Next.js, and Node.js. Building scalable web applications with modern technologies.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
   <html lang="en" className="js-focus-visible" data-js-focus-visible="">
      <body>
        <div className="page-content">
          <div className="animated-bg"></div>
          <div className="grid-pattern"></div>
          <Navbar />
          <main className="main-content">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}