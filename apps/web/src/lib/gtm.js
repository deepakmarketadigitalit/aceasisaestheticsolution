/**
 * Helpers for pushing events into the Google Tag Manager dataLayer.
 * GTM is loaded in index.html (container GTM-PDCCN9NB).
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
