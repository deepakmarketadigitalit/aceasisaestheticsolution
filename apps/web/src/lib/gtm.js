/**
 * Helpers for pushing events into the Google Tag Manager dataLayer.
 * GTM is loaded in index.html (container GTM-W824DW2C).
 */

/** Pushes any payload into the GTM dataLayer. */
export function pushToDataLayer(payload) {
	if (typeof window === 'undefined') {
		return;
	}

	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push(payload);
}

/** Generic custom event helper: trackEvent('event_name', { key: 'value' }). */
export function trackEvent(eventName, params = {}) {
	pushToDataLayer({ event: eventName, ...params });
}

/** Unique id attached to a form submission so a conversion can only fire once. */
export function createLeadId() {
	if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
		return crypto.randomUUID();
	}

	return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

/**
 * Fires the GA4 recommended "generate_lead" event once, on the thank-you page.
 * Create a Custom Event trigger for "generate_lead" in GTM to send it to
 * GA4 / Google Ads.
 */
export function trackLead({ formName, leadType, treatment = '', leadId = '' }) {
	trackEvent('generate_lead', {
		form_name: formName,
		lead_type: leadType,
		...(treatment ? { treatment } : {}),
		...(leadId ? { lead_id: leadId } : {}),
	});
}

/** Google Ads "Submit lead form" conversion action. */
const GOOGLE_ADS_CONVERSION = {
	sendTo: 'AW-18612772127/Znk1CM2d2cUdEJ-6oatF',
	value: 1.0,
	currency: 'INR',
};

/**
 * Fires the Google Ads lead conversion. Call this from the thank-you page only,
 * after a successful form submission, so a page view is never counted as a lead.
 * The gtag helper in index.html queues the command for the Google tag that GTM
 * loads for AW-18612772127.
 */
export function trackGoogleAdsConversion() {
	if (typeof window === 'undefined') {
		return;
	}

	const conversion = {
		send_to: GOOGLE_ADS_CONVERSION.sendTo,
		value: GOOGLE_ADS_CONVERSION.value,
		currency: GOOGLE_ADS_CONVERSION.currency,
	};

	if (typeof window.gtag === 'function') {
		window.gtag('event', 'conversion', conversion);
		return;
	}

	// Fallback for setups that route Google Ads conversions through GTM triggers.
	pushToDataLayer({ event: 'conversion', ...conversion });
}
