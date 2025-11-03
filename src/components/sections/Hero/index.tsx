'use client';

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-indian-dark overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=1920')] bg-cover bg-center opacity-30"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto mt-16">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          AMERICA&apos;S FIRST
        </h1>
        <p className="text-2xl md:text-4xl font-light text-white mb-8 text-indian-red">
          MOTORCYCLE COMPANY
        </p>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
          Experience the legendary craftsmanship and timeless design that defines Indian Motorcycle
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="#models"
            className="px-8 py-4 bg-indian-red text-white text-lg font-semibold rounded-md hover:bg-red-700 transition-all transform hover:scale-105 shadow-lg"
          >
            Explore Models
          </Link>
          <Link
            href="/configurator"
            className="px-8 py-4 bg-transparent text-white text-lg font-semibold rounded-md border-2 border-white hover:bg-white hover:text-gray-900 transition-all"
          >
            Build Your Own
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}

