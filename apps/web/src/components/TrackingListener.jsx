import { useEffect } from 'react';
import { trackEvent } from '@/lib/gtm';

const PHONE_LINK_PATTERN = /^tel:/i;
const WHATSAPP_LINK_PATTERN = /^https?:\/\/(?:wa\.me|api\.whatsapp\.com)\//i;

const getPhoneNumber = (href) => href.replace(PHONE_LINK_PATTERN, '').replace(/[^\d+]/g, '');

/**
 * One document-level listener so every phone/WhatsApp link on the site is
 * tracked, including links added later. Mounted once inside <Router>.
 */
const TrackingListener = () => {
  useEffect(() => {
    const handleClick = (event) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest('a[href]');

      if (!anchor) {
        return;
      }

      const href = anchor.getAttribute('href') || '';
      const pageLocation = window.location.href;

      if (PHONE_LINK_PATTERN.test(href)) {
        trackEvent('phone_click', {
          phone_number: getPhoneNumber(href),
          link_url: href,
          page_location: pageLocation,
        });
        return;
      }

      if (WHATSAPP_LINK_PATTERN.test(href)) {
        trackEvent('whatsapp_click', {
          link_url: href,
          page_location: pageLocation,
        });
      }
    };

    // Capture phase: push to the dataLayer before the browser follows the link.
    document.addEventListener('click', handleClick, true);

    return () => document.removeEventListener('click', handleClick, true);
  }, []);

  return null;
};

export default TrackingListener;
