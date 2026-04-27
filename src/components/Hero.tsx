'use client'

import { Phone, Clock, Shield, Award, CheckCircle } from 'lucide-react'

const PHONE_NUMBER = '(214) 524-9869'
const PHONE_LINK = 'tel:+12145249869'

export default function Hero() {
  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 bg-gradient-to-b from-white to-green-50 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Urgent Banner */}
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-full text-sm font-semibold">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
              <span>4 Plumbers Currently Available in Your Area</span>
            </div>

            {/* Main Headline */}
            <h1 className="heading-1 text-foreground">
              24/7 Emergency Plumbing Services in{' '}
              <span className="text-green-600">Dallas, TX</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-600 max-w-xl">
              Fast, reliable, and affordable plumbing solutions across all of Texas. Our licensed professionals arrive within 60 minutes for emergencies. No overtime charges, ever.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-4">
              <div className="trust-badge">
                <Shield className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-foreground">Licensed & Insured</span>
              </div>
              <div className="trust-badge">
                <Award className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-foreground">50+ Years Experience</span>
              </div>
              <div className="trust-badge">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-foreground">100% Satisfaction</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={PHONE_LINK}
                className="btn-accent bg-green-600 hover:bg-green-700 flex items-center justify-center gap-3 text-lg group"
              >
                <Phone className="w-6 h-6 group-hover:animate-bounce-subtle" />
                Call Now - Free Estimate
              </a>
              <a
                href="#contact"
                className="btn-outline border-green-600 text-green-600 hover:bg-green-600 hover:text-white flex items-center justify-center gap-2 text-lg"
              >
                Get Free Estimate
              </a>
            </div>

            {/* Phone Number (Large) */}
            <a
              href={PHONE_LINK}
              className="inline-flex items-center gap-3 text-3xl md:text-4xl font-bold text-green-600 hover:text-green-700 transition-colors"
            >
              <Phone className="w-8 h-8" />
              {PHONE_NUMBER}
            </a>

            {/* Urgency Points */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700">24/7 Available</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700">Same-Day Service</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700">Under 60 Min Response</span>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800&q=80"
                alt="Professional plumber fixing pipes"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

              {/* Floating Card - Response Time */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Average Response Time</p>
                    <p className="text-2xl font-bold text-green-600">45 Minutes</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Jobs Completed Today</p>
                    <p className="text-2xl font-bold text-foreground">127</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Badge - Reviews */}
            <div className="absolute -top-4 -right-4 md:top-8 md:-right-8 bg-white rounded-xl shadow-xl p-4 animate-bounce-subtle">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white text-xs font-bold border-2 border-white"
                    >
                      {String.fromCharCode(64 + i + 6)}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm font-medium text-foreground">1200+ Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}