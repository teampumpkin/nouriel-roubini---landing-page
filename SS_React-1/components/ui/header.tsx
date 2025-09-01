'use client'

import React from "react";
import Link from "next/link";
import Image from "next/image";

export const Header = (): JSX.Element => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between px-4 h-[84px] max-w-[1280px] mx-auto">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            className="h-8 w-auto"
            alt="Nouriel Roubini Logo"
            src="https://c.animaapp.com/mezigjm2s7FmIi/img/frame-969.svg"
            width={120}
            height={32}
            priority
          />
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href="#bio"
            className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
          >
            BIO
          </Link>
          <Link
            href="#academia"
            className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
          >
            ACADEMIA
          </Link>
          <Link
            href="#foresights"
            className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
          >
            FORESIGHTS
          </Link>
          <Link
            href="#insights"
            className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
          >
            INSIGHTS
          </Link>
          <Link
            href="#media"
            className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
          >
            MEDIA
          </Link>
          <Link
            href="#books"
            className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
          >
            BOOKS
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors"
          >
            CONTACT
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button className="md:hidden p-2" aria-label="Open mobile menu">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
};