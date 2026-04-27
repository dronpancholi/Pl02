'use client'

import { Phone, MessageCircle } from 'lucide-react'

const PHONE_LINK = 'tel:+12145249869'
const SMS_LINK = 'sms:+12145249869'

export default function StickyCTA() {
  return (
    <>
      {/* Desktop - Fixed Right Sidebar */}
      <div className="hidden lg:block fixed right-0 top-1/2 -translate-y-1/2 z-40">
        <div className="flex flex-col gap-2 p-2 bg-white shadow-lg rounded-l-lg border border-l-0 border-green-200">
          <a
            href={PHONE_LINK}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700 transition-colors group"
          >
            <Phone className="w-5 h-5 group-hover:animate-bounce-subtle" />
            <span className="font-semibold">Call Now</span>
          </a>
          <a
            href={SMS_LINK}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="font-semibold">Text</span>
          </a>
        </div>
      </div>

      {/* Mobile - Fixed Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-green-200 shadow-lg">
        <div className="flex items-center gap-2 p-3">
          <a
            href={PHONE_LINK}
            className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white font-bold py-4 rounded-xl hover:bg-green-700 transition-colors active:scale-95"
          >
            <Phone className="w-6 h-6" />
            <span>Call Now</span>
          </a>
          <a
            href={SMS_LINK}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white font-bold px-6 py-4 rounded-xl hover:bg-blue-700 transition-colors active:scale-95"
          >
            <MessageCircle className="w-6 h-6" />
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 bg-green-700 text-white font-bold px-6 py-4 rounded-xl hover:bg-green-800 transition-colors active:scale-95"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Spacer for mobile sticky bar */}
      <div className="lg:hidden h-20" />
    </>
  )
}