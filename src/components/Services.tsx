'use client'

import { Phone, Droplets, Wrench, Zap, Thermometer, Flame } from 'lucide-react'

const PHONE_LINK = 'tel:+12145249869'

const services = [
  {
    icon: Zap,
    title: 'Emergency Plumbing',
    description: 'Burst pipes, flooding, or major leaks? We respond within 60 minutes, 24/7. No emergency is too big or too small.',
    features: ['24/7 Availability', 'Under 60 Min Response', 'No Overtime Charges'],
  },
  {
    icon: Droplets,
    title: 'Drain Cleaning',
    description: ' clogged drains, sinks, or toilets? We use advanced equipment including jetting to clear blockages fast and prevent future issues.',
    features: ['Camera Inspection', 'Hydro Jetting', 'Root Removal'],
  },
  {
    icon: Wrench,
    title: 'Leak Repair',
    description: 'From dripping faucets to hidden pipe leaks, we find and fix leaks before they cause major water damage to your Texas home.',
    features: ['Leak Detection', 'Pipe Repair', 'Fixture Replacement'],
  },
  {
    icon: Thermometer,
    title: 'Water Heater Services',
    description: 'Installation, repair, and maintenance for all water heater types. Tank and tankless systems. Hot water restored same day.',
    features: ['Tank & Tankless', 'Repair & Installation', 'Maintenance Plans'],
  },
  {
    icon: Flame,
    title: 'Gas Line Services',
    description: 'Professional gas line installation, repair, and safety inspections. Keep your family safe with our certified gas technicians.',
    features: ['Gas Leak Detection', 'Line Installation', 'Safety Inspections'],
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-green-50 text-green-600 font-semibold rounded-full text-sm mb-4">
            Our Services
          </span>
          <h2 className="heading-2 text-foreground mb-4">
            Complete Plumbing Solutions for Dallas & All of Texas
          </h2>
          <p className="text-lg text-gray-600">
            From emergency repairs to scheduled maintenance, we handle all your plumbing needs with expertise and care. Serving Dallas, Fort Worth, Arlington, and beyond.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white border-2 border-green-100 rounded-2xl p-6 hover:border-green-500 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-600 transition-colors duration-300">
                <service.icon className="w-7 h-7 text-green-600 group-hover:text-white transition-colors duration-300" />
              </div>

              {/* Title */}
              <h3 className="heading-3 text-foreground mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 mb-4">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={PHONE_LINK}
                className="btn-outline border-green-600 text-green-600 hover:bg-green-600 hover:text-white w-full text-center text-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-green-600 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="heading-3 text-white mb-4">
            Not Sure What You Need?
          </h3>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">
            Describe your plumbing issue and get a free diagnosis over the phone. Our experts are standing by 24/7.
          </p>
          <a
            href={PHONE_LINK}
            className="inline-flex items-center gap-3 bg-white text-green-600 font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Phone className="w-5 h-5" />
            Call for Free Diagnosis
          </a>
        </div>
      </div>
    </section>
  )
}