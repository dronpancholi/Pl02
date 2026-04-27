'use client'

import { Phone, Menu, X } from 'lucide-react'
import { useState } from 'react'
import Link from 'next/link'

const PHONE_NUMBER = '(214) 524-9869'
const PHONE_LINK = 'tel:+12145249869'

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <span className="font-heading font-bold text-xl text-foreground">
              Texas <span className="text-green-600">Service</span> Plumbing
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-foreground hover:text-green-600 transition-colors font-medium">
              Services
            </a>
            <a href="#why-us" className="text-foreground hover:text-green-600 transition-colors font-medium">
              Why Us
            </a>
            <a href="#reviews" className="text-foreground hover:text-green-600 transition-colors font-medium">
              Reviews
            </a>
            <a href="#faq" className="text-foreground hover:text-green-600 transition-colors font-medium">
              FAQ
            </a>
            <a href="#contact" className="text-foreground hover:text-green-600 transition-colors font-medium">
              Contact
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={PHONE_LINK}
              className="flex items-center gap-2 text-green-600 font-bold hover:text-green-700 transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>{PHONE_NUMBER}</span>
            </a>
            <a href={PHONE_LINK} className="btn-accent bg-green-600 hover:bg-green-700 text-sm">
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border py-4 animate-fade-in">
            <div className="flex flex-col gap-4">
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-foreground hover:text-green-600 transition-colors font-medium"
              >
                Services
              </a>
              <a
                href="#why-us"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-foreground hover:text-green-600 transition-colors font-medium"
              >
                Why Us
              </a>
              <a
                href="#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-foreground hover:text-green-600 transition-colors font-medium"
              >
                Reviews
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-foreground hover:text-green-600 transition-colors font-medium"
              >
                FAQ
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-foreground hover:text-green-600 transition-colors font-medium"
              >
                Contact
              </a>
              <div className="border-t border-border pt-4 mt-2">
                <a
                  href={PHONE_LINK}
                  className="btn-accent bg-green-600 hover:bg-green-700 flex items-center justify-center gap-2 mx-4"
                >
                  <Phone className="w-5 h-5" />
                  Call Now - {PHONE_NUMBER}
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}