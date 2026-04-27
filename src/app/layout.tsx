import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '24/7 Emergency Plumber in Dallas TX | Texas Service Plumbing',
  description: 'Need an emergency plumber in Dallas? Texas Service Plumbing offers 24/7 plumbing services including drain cleaning, leak repair, water heater installation, and gas line services. Licensed, insured & serving all of TX!',
  keywords: 'plumber Dallas TX, emergency plumber, 24 hour plumber, drain cleaning, leak repair, water heater, gas line, Fort Worth, Arlington, Texas',
  openGraph: {
    title: '24/7 Emergency Plumber in Dallas TX | Texas Service Plumbing',
    description: 'Need an emergency plumber in Dallas? Available 24/7 with fast response times. Licensed, insured, and trusted by thousands across Texas.',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Plumber",
              "name": "Texas Service Plumbing",
              "description": "24/7 Emergency Plumbing Services in Dallas, Fort Worth, and all of Texas",
              "url": "https://www.texasserviceplumbing.com",
              "telephone": "+1-214-524-9869",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Dallas",
                "addressRegion": "TX",
                "addressCountry": "US"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 32.7767,
                "longitude": -96.7970
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                "opens": "00:00",
                "closes": "23:59"
              },
              "priceRange": "$$",
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.8",
                "reviewCount": "1200+"
              }
            })
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}