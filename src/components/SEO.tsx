import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'business';
  schema?: any;
}

export function SEO({
  title = "KinetiQ-Fit | Elite Movement & Performance",
  description = "KINETIQ-FIT is a high-performance movement ecosystem for individuals and organizations. Join the tribe today.",
  keywords = "fitness, movement, performance, wellness, corporate wellness, training, endurance, discipline",
  image,
  url = "https://kinetiq-fit.com",
  type = "website",
  schema,
}: SEOProps) {
  const siteTitle = title.includes("KinetiQ-Fit") ? title : `${title} | KinetiQ-Fit`;

  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": type === 'business' ? 'LocalBusiness' : 'Organization',
    "name": "KinetiQ-Fit",
    "url": "https://kinetiq-fit.com",
    "logo": "https://kinetiq-fit.com/favicon.ico",
    "description": description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "View Park Towers, 17TH Floor, Monrovia Street",
      "addressLocality": "Nairobi",
      "addressCountry": "KE"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+254-724-436800",
      "contactType": "customer service"
    },
    "sameAs": [
      "https://www.instagram.com/kinetiq_fit",
      "https://chat.whatsapp.com/L5POnhX4tjm1oUMLQ0WBjY"
    ]
  };

  return (
    <Helmet>
      {/* Google Tag (gtag.js) - Manually injected after <head> as requested */}
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-1WT6P0X1JS" />
      <script>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-1WT6P0X1JS');
        `}
      </script>

      {/* Standard metadata tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={url} />

      {/* Google Search Console Verification */}
      <meta name="google-site-verification" content="GSC_VERIFICATION_CODE_HERE" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type === 'article' ? 'article' : 'website'} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      {image && <meta property="og:image" content={image} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}

      {/* Schema.org JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(schema || defaultSchema)}
      </script>
    </Helmet>
  );
}
