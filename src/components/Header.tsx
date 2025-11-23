'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full z-50 bg-rose-400 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-end py-4">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {siteConfig.navLinks.map((link) => (
              link.external ? (
                <a
                  key={link.text}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 font-bold uppercase tracking-wider hover:text-blue-700 transition-colors"
                >
                  {link.text}
                </a>
              ) : (
                <Link
                  key={link.text}
                  href={link.href}
                  className="text-gray-800 font-bold uppercase tracking-wider hover:text-blue-700 transition-colors"
                >
                  {link.text}
                </Link>
              )
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4">
            {siteConfig.navLinks.map((link) => (
              link.external ? (
                <a
                  key={link.text}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-3 text-right text-gray-800 font-bold uppercase tracking-wider border-b border-gray-200 hover:text-blue-700"
                >
                  {link.text}
                </a>
              ) : (
                <Link
                  key={link.text}
                  href={link.href}
                  className="block py-3 text-right text-gray-800 font-bold uppercase tracking-wider border-b border-gray-200 hover:text-blue-700"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.text}
                </Link>
              )
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
