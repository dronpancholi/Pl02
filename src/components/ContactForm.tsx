'use client'

import { useState, FormEvent } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Loader2 } from 'lucide-react'

const PHONE_LINK = 'tel:+12145249869'
const SMS_LINK = 'sms:+12145249869'

const services = [
  'Emergency Plumbing',
  'Drain Cleaning',
  'Leak Repair',
  'Water Heater',
  'Gas Line Services',
  'Other',
]

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!formState.name.trim()) {
      newErrors.name = 'Please enter your name'
    }

    if (!formState.phone.trim()) {
      newErrors.phone = 'Please enter your phone number'
    } else if (!/^[\d\s\-\(\)]+$/.test(formState.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    if (!formState.service) {
      newErrors.service = 'Please select a service'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    setStatus('loading')

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))

    setStatus('success')
    setFormState({ name: '', phone: '', email: '', service: '', message: '' })
  }

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left Column - Info */}
          <div>
            <span className="inline-block px-4 py-1 bg-green-50 text-green-600 font-semibold rounded-full text-sm mb-4">
              Contact Us
            </span>
            <h2 className="heading-2 text-foreground mb-4">
              Get Your Free Estimate Today
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Ready to solve your plumbing problem? Fill out the form or call us directly for immediate assistance.
            </p>

            {/* Contact Info Cards */}
            <div className="space-y-4 mb-8">
              <a href={PHONE_LINK} className="flex items-start gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Call Us Anytime</p>
                  <p className="text-2xl font-bold text-green-600">(214) 524-9869</p>
                  <p className="text-sm text-gray-500">24/7 Emergency Line</p>
                </div>
              </a>

              <a href="mailto:info@texasserviceplumbing.com" className="flex items-start gap-4 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email Us</p>
                  <p className="text-lg text-blue-600">info@texasserviceplumbing.com</p>
                  <p className="text-sm text-gray-500">Response within 1 hour</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Service Area</p>
                  <p className="text-foreground">Dallas, Fort Worth & All of Texas</p>
                  <p className="text-sm text-gray-500">We come to you!</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl">
                <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Hours</p>
                  <p className="text-foreground">24 Hours, 7 Days a Week</p>
                  <p className="text-sm text-gray-500">No overtime charges ever</p>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={PHONE_LINK}
                className="btn-accent bg-green-600 hover:bg-green-700 flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a
                href={SMS_LINK}
                className="btn-accent bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Text Us
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-green-50 rounded-2xl p-8">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="heading-3 text-foreground mb-4">Thank You!</h3>
                <p className="text-gray-600 mb-6 max-w-md">
                  Your message has been received. We&apos;ll get back to you within 1 hour during business hours, or first thing next morning for after-hours submissions.
                </p>
                <a href={PHONE_LINK} className="btn-accent bg-green-600 hover:bg-green-700">
                  Need Immediate Help? Call Now
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="heading-3 text-foreground">Request a Free Estimate</h3>

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border-2 ${errors.name ? 'border-red-500' : 'border-green-200'} bg-white focus:border-green-500 focus:outline-none transition-colors`}
                    placeholder="John Smith"
                  />
                  {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border-2 ${errors.phone ? 'border-red-500' : 'border-green-200'} bg-white focus:border-green-500 focus:outline-none transition-colors`}
                    placeholder="(214) 555-0123"
                  />
                  {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                </div>

                {/* Email (Optional) */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email <span className="text-gray-400">(optional)</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-green-200 bg-white focus:border-green-500 focus:outline-none transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                    Service Needed <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="service"
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                    className={`w-full px-4 py-3 rounded-lg border-2 ${errors.service ? 'border-red-500' : 'border-green-200'} bg-white focus:border-green-500 focus:outline-none transition-colors`}
                  >
                    <option value="">Select a service...</option>
                    {services.map((service) => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                  {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Describe Your Issue <span className="text-gray-400">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border-2 border-green-200 bg-white focus:border-green-500 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your plumbing problem..."
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-accent bg-green-600 hover:bg-green-700 w-full flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Get Free Estimate
                    </>
                  )}
                </button>

                <p className="text-center text-sm text-gray-500">
                  We respond within 1 hour. For immediate help, call{' '}
                  <a href={PHONE_LINK} className="text-green-600 font-semibold">(214) 524-9869</a>
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <div className="bg-green-50 rounded-2xl p-8 text-center">
            <h3 className="heading-3 text-foreground mb-4">
              Serving All of Texas
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              From Dallas to Fort Worth, Arlington to Plano—we have plumbers stationed throughout the DFW metroplex ready to serve you 24/7.
            </p>
            {/* Google Maps Embed Placeholder */}
            <div className="bg-white rounded-xl overflow-hidden shadow-sm aspect-video max-w-4xl mx-auto">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d342678.222793746!2d-97.43860054564068!3d32.81484735734763!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864c19f77b210d8b%3A0x7c8b9c9d3c9e0d0c!2sDallas%2C%20TX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Texas Service Plumbing Service Area - Dallas Fort Worth"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}