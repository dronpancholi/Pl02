'use client'

import { Clock, DollarSign, Shield, Award, Users, ThumbsUp } from 'lucide-react'

const features = [
  {
    icon: Clock,
    stat: '<60',
    unit: 'min',
    title: 'Fast Response Time',
    description: 'We arrive at your Dallas/Fort Worth home within an hour for any emergency.',
  },
  {
    icon: DollarSign,
    stat: '$0',
    unit: '',
    title: 'No Hidden Charges',
    description: 'Upfront pricing. You pay what we quote. No surprises on your bill.',
  },
  {
    icon: Shield,
    stat: '100%',
    unit: '',
    title: 'Licensed & Insured',
    description: 'Every plumber is fully licensed, bonded, and insured for your protection.',
  },
  {
    icon: Award,
    stat: '50+',
    unit: 'yrs',
    title: 'Local Experience',
    description: 'Serving Texas homeowners with expert plumbing since 1974.',
  },
  {
    icon: Users,
    stat: '50K+',
    unit: '',
    title: 'Happy Customers',
    description: 'Join thousands of satisfied Texas families who trust us.',
  },
  {
    icon: ThumbsUp,
    stat: '4.8',
    unit: '/5',
    title: 'Star Rating',
    description: 'Our customers consistently rate us 5 stars on Google and Yelp.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="section-padding bg-green-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-green-100 text-green-600 font-semibold rounded-full text-sm mb-4">
            Why Choose Us
          </span>
          <h2 className="heading-2 text-foreground mb-4">
            Texas&apos; Most Trusted Plumbing Experts
          </h2>
          <p className="text-lg text-gray-600">
            When plumbing disasters strike, you need someone you can trust. Here&apos;s why 50,000+ Texas homeowners choose Texas Service Plumbing.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-7 h-7 text-green-600" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-3xl font-bold text-foreground">{feature.stat}</span>
                    <span className="text-lg font-semibold text-green-600">{feature.unit}</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12">
          <h3 className="heading-3 text-center text-foreground mb-8">
            Trusted & Certified
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {['Licensed Master Plumber', 'BBB A+ Rated', 'State Certified', 'Local Business'].map((cert, i) => (
              <div key={i} className="flex items-center gap-2">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span className="font-semibold text-foreground">{cert}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Service Areas */}
        <div className="mt-12 bg-white rounded-2xl p-8 md:p-12">
          <h3 className="heading-3 text-center text-foreground mb-8">
            Proudly Serving All of Texas
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {['Dallas', 'Fort Worth', 'Arlington', 'Plano', 'Irving', 'Garland', 'Frisco', 'McKinney', 'Grand Prairie', 'Carrollton'].map((city) => (
              <span key={city} className="px-4 py-2 bg-green-50 text-green-700 rounded-full font-medium">
                {city}
              </span>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-6">
            And surrounding areas. Call us to check if we service your location.
          </p>
        </div>
      </div>
    </section>
  )
}