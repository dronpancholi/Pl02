'use client'

import { Star, MapPin, CheckCircle } from 'lucide-react'

const reviews = [
  {
    name: 'Jennifer Martinez',
    location: 'Dallas, TX',
    rating: 5,
    date: '2 days ago',
    title: 'Emergency fix at midnight!',
    text: 'Burst pipe on a Saturday night. Texas Service Plumbing arrived in 35 minutes and had everything fixed before my kids woke up. Incredible service!',
    service: 'Emergency Pipe Repair',
  },
  {
    name: 'Robert Chen',
    location: 'Fort Worth, TX',
    rating: 5,
    date: '1 week ago',
    title: 'Best plumber in DFW',
    text: 'Had a major clog that two other companies couldn\'t fix. These guys used hydro jetting and cleared it right out. Fair price too. Highly recommend!',
    service: 'Drain Cleaning',
  },
  {
    name: 'Amanda Wilson',
    location: 'Arlington, TX',
    rating: 5,
    date: '2 weeks ago',
    title: 'Water heater replacement',
    text: 'Quick, professional, and clean. They installed our new tankless water heater and even explained how to maintain it. Top-notch service.',
    service: 'Water Heater Installation',
  },
  {
    name: 'David Thompson',
    location: 'Plano, TX',
    rating: 5,
    date: '3 weeks ago',
    title: 'Leak detection saved my home',
    text: 'They found a slow leak behind my walls before it caused major damage. The technician was thorough and honest. Fixed everything same day.',
    service: 'Leak Detection & Repair',
  },
  {
    name: 'Sarah Johnson',
    location: 'Irving, TX',
    rating: 5,
    date: '1 month ago',
    title: 'Gas line safety check',
    text: 'Called them for a gas line inspection and they were fantastic. Very thorough, explained everything, and gave us peace of mind. Will use again!',
    service: 'Gas Line Services',
  },
  {
    name: 'Michael Brown',
    location: 'Dallas, TX',
    rating: 5,
    date: '1 month ago',
    title: 'Always reliable',
    text: 'We\'ve used Texas Service Plumbing for three years now. They\'ve handled everything from minor leaks to major installations. Never disappointed.',
    service: 'General Maintenance',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1 bg-green-50 text-green-600 font-semibold rounded-full text-sm mb-4">
            Customer Reviews
          </span>
          <h2 className="heading-2 text-foreground mb-4">
            What Texas Homeowners Say
          </h2>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>
            <span className="text-2xl font-bold text-foreground">4.8</span>
            <span className="text-gray-600">from 1200+ reviews</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>Based on reviews from across Texas</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-green-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                    {review.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{review.name}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {review.location}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{review.date}</span>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i <= review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                  />
                ))}
              </div>

              {/* Title */}
              <h4 className="font-semibold text-foreground mb-2">{review.title}</h4>

              {/* Text */}
              <p className="text-gray-600 text-sm mb-4">{review.text}</p>

              {/* Service Tag */}
              <div className="flex items-center gap-2 pt-4 border-t border-green-200">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-xs font-medium text-gray-600">{review.service}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Google Reviews Badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-white border border-green-200 rounded-full px-6 py-3 shadow-sm">
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="font-medium text-foreground">Rated 4.8/5 on Google</span>
          </div>
        </div>
      </div>
    </section>
  )
}