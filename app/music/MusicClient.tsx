"use client";

import Navbar from '../../components/Navbar';
import PageTransition from '../../components/PageTransition';

export default function MusicClient() {
  return (
    <div className="min-h-screen relative pb-10 flex flex-col">
      <Navbar />
      <PageTransition>
        <div className="w-full max-w-7xl mx-auto mt-24 md:mt-28 px-4 sm:px-6 md:px-10 relative z-10" style={{ minHeight: '70vh' }}></div>
      </PageTransition>
    </div>
  );
}
