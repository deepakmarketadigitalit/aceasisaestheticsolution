const CONTACT_ENDPOINT = '/api/contact';

/**
 * Sends contact/enquiry data to the server-side email endpoint.
 * Throws an Error with a user-friendly message when the request fails.
 */
export async function sendContactEmail(payload) {
  let response;

  try {
    response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Contact-Form': '1',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error('Network error. Please check your connection and try again.');
  }

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok || !data.ok) {
    const error = new Error(data.error || 'We could not send your message. Please try again.');
    error.fieldErrors = data.errors || {};
    error.status = response.status;
    throw error;
  }

  return data;
}
