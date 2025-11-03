'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    'Models',
    'Build',
    'Accessories',
    'Apparel',
    'Locate Dealer',
    'Riders',
    'Support',
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-bold text-indian-red">INDIAN</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm font-medium text-gray-700 hover:text-indian-red transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="#test-ride"
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-indian-red transition-colors"
            >
              Test Ride
            </Link>
            <Link
              href="/configurator"
              className="px-6 py-2 bg-indian-red text-white text-sm font-medium rounded-md hover:bg-red-700 transition-colors"
            >
              Build & Price
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            {navItems.map((item) => (
              <Link
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="block px-4 py-2 text-base font-medium text-gray-700 hover:text-indian-red hover:bg-gray-50 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
            <div className="px-4 py-4 space-y-2">
              <Link
                href="#test-ride"
                className="block w-full px-4 py-2 text-center text-sm font-medium text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
                onClick={() => setIsMenuOpen(false)}
              >
                Test Ride
              </Link>
              <Link
                href="/configurator"
                className="block w-full px-4 py-2 text-center text-sm font-medium text-white bg-indian-red rounded-md hover:bg-red-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Build & Price
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

