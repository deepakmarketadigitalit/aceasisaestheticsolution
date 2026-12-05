import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, CalendarDays, MessageCircle, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { trackGoogleAdsConversion, trackLead } from '@/lib/gtm';

const LEAD_FORM_NAMES = {
  enquiry: 'consultation_dialog',
  appointment: 'appointment_form',
  'quick-inquiry': 'quick_inquiry_form',
};

const ThankYouPage = () => {
  const { state } = useLocation();
  const firstName = state?.name?.trim()?.split(' ')[0] || '';
  const isAppointment = state?.type === 'appointment';
  const treatment = state?.treatment;
  const date = state?.date;
  const leadId = state?.leadId;
  const leadType = state?.type;

  // Both the contact page forms and the popup form land here after a successful
  // submit, so this is the single place a conversion is fired. The leadId guard
  // keeps a refresh or back-navigation from counting the same lead twice.
  useEffect(() => {
    if (!leadId || !leadType) {
      return;
    }

    const storageKey = `aceasis_lead_tracked:${leadId}`;

    try {
      if (sessionStorage.getItem(storageKey)) {
        return;
      }
      sessionStorage.setItem(storageKey, '1');
    } catch {
      // Storage can be unavailable in private mode; the event still fires once per load.
    }

    trackLead({
      formName: LEAD_FORM_NAMES[leadType] || 'unknown_form',
      leadType,
      treatment: treatment || '',
      leadId,
    });

    trackGoogleAdsConversion();
  }, [leadId, leadType, treatment]);

  return (
    <>
      <Helmet>
        <title>Thank You | Aceasis Aesthetic Solution</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <Header />

      <main className="pt-20 min-h-screen bg-gradient-to-br from-amber-50 via-white to-rose-50">
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center shadow-lg"
              >
                <CheckCircle2 className="h-12 w-12 text-white" />
              </motion.div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {isAppointment ? 'Appointment Request Received!' : 'Thank You!'}
              </h1>

              {firstName && (
                <p className="text-xl font-semibold text-amber-700 mb-4">
                  Thank you, {firstName}!
                </p>
              )}

              <p className="text-lg text-gray-600 max-w-xl mx-auto mb-8">
                {isAppointment
                  ? "Your appointment request has been received. Our team will contact you shortly to confirm your booking."
                  : "Your message has been received. Our team will get back to you within 24 hours."}
              </p>

              {(treatment || date) && (
                <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-4 rounded-xl bg-amber-50 border border-amber-100 px-6 py-4 mb-8 text-left">
                  {treatment && (
                    <div>
                      <p className="text-sm text-gray-500">Treatment</p>
                      <p className="font-semibold text-gray-900">{treatment}</p>
                    </div>
                  )}
                  {date && (
                    <div className="flex items-start gap-2">
                      <CalendarDays className="h-5 w-5 text-amber-600 mt-0.5" />
                      <div>
                        <p className="text-sm text-gray-500">Preferred Date</p>
                        <p className="font-semibold text-gray-900">
                          {new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  asChild
                  className="w-full sm:w-auto bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white"
                >
                  <Link to="/">
                    <Home className="h-5 w-5 mr-2" />
                    Back to Home
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="w-full sm:w-auto border-green-600 text-green-700 hover:bg-green-50 hover:text-green-800"
                >
                  <a href="https://wa.me/919674188313" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>

              <p className="mt-8 text-sm text-gray-500">
                Need help? Call us at{' '}
                <a href="tel:9674188313" className="text-amber-600 hover:text-amber-700 font-medium">
                  9674188313
                </a>
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default ThankYouPage;
