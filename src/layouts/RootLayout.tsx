import type { ReactNode } from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <div className="min-h-screen bg-[#080b12] text-white">
      <Navbar />

      <main className="min-h-screen">{children}</main>

      <Footer />
    </div>
  );
}
