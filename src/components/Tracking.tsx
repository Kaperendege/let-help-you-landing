import { useEffect } from 'react';

// Configuration for various tracking services
// Replace placeholders with your actual IDs
const TRACKING_CONFIG = {
  gtmId: 'GTM-XXXXXXX', // Replace with your GTM ID
  metaPixelId: '',      // Replace with your Meta Pixel ID (optional)
  googleAdsId: '',      // Replace with your Google Ads Conversion ID (optional)
};

declare global {
  interface Window {
    dataLayer: any[];
    fbq: any;
    _fbq: any;
    gtag: (...args: any[]) => void;
  }
}

/**
 * Global tracking component to inject GTM, Meta Pixel, and Google Ads snippets.
 * GA4 is handled manually in the SEO component using the provided Google tag script.
 */
export function Tracking() {
  useEffect(() => {
    // 1. Google Tag Manager Integration
    if (TRACKING_CONFIG.gtmId) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      
      const gtmScript = document.createElement('script');
      gtmScript.async = true;
      gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${TRACKING_CONFIG.gtmId}`;
      document.head.appendChild(gtmScript);

      // GTM Noscript injection for browsers with JS disabled (fallback)
      if (!document.getElementById('gtm-noscript')) {
        const noscript = document.createElement('noscript');
        noscript.id = 'gtm-noscript';
        noscript.innerHTML = `<iframe src="https://www.googletagmanager.com/ns.html?id=${TRACKING_CONFIG.gtmId}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`;
        document.body.insertBefore(noscript, document.body.firstChild);
      }
    }

    // 2. Meta Pixel Integration (Optional)
    if (TRACKING_CONFIG.metaPixelId) {
      if (!window.fbq) {
        (window as any).fbq = function() {
          (window as any).fbq.callMethod ? (window as any).fbq.callMethod.apply((window as any).fbq, arguments) : (window as any).fbq.queue.push(arguments);
        };
        if (!(window as any)._fbq) (window as any)._fbq = (window as any).fbq;
        (window as any).fbq.push = (window as any).fbq;
        (window as any).fbq.loaded = true;
        (window as any).fbq.version = '2.0';
        (window as any).fbq.queue = [];
        
        const pixelScript = document.createElement('script');
        pixelScript.async = true;
        pixelScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
        document.head.appendChild(pixelScript);
      }
      
      window.fbq('init', TRACKING_CONFIG.metaPixelId);
      window.fbq('track', 'PageView');
    }

    // 3. Google Ads Conversion Tracking (Optional)
    if (TRACKING_CONFIG.googleAdsId) {
      const adsScript = document.createElement('script');
      adsScript.async = true;
      adsScript.src = `https://www.googletagmanager.com/gtag/js?id=${TRACKING_CONFIG.googleAdsId}`;
      document.head.appendChild(adsScript);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function(...args: any[]){window.dataLayer.push(arguments);};
      window.gtag('js', new Date());
      window.gtag('config', TRACKING_CONFIG.googleAdsId);
    }
  }, []);

  return null;
}
