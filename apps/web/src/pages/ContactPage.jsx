import React, { useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Clock, MessageCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getAllTreatments } from '@/data/treatments';
import { sendContactEmail } from '@/lib/contactApi';
import { createLeadId, trackEvent } from '@/lib/gtm';

const ContactPage = () => {
  const navigate = useNavigate();
  const startedAtRef = useRef(Date.now());
  const appointmentStartedRef = useRef(false);
  const inquiryStartedRef = useRef(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isInquirySubmitting, setIsInquirySubmitting] = useState(false);
  const [inquiryError, setInquiryError] = useState('');
  const [inquiryData, setInquiryData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    website: ''
  });
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    treatment: '',
    date: '',
    time: '',
    message: '',
    website: ''
  });

  const treatments = getAllTreatments();

  const handleChange = (e) => {
    if (!appointmentStartedRef.current) {
      appointmentStartedRef.current = true;
      trackEvent('form_start', { form_name: 'appointment_form' });
    }

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!formData.name || !formData.phone || !formData.email || !formData.treatment || !formData.date) {
      setSubmitError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);

    try {
      await sendContactEmail({
        ...formData,
        type: 'appointment',
        startedAt: startedAtRef.current
      });

      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      const newAppointment = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toISOString()
      };
      appointments.push(newAppointment);
      localStorage.setItem('appointments', JSON.stringify(appointments));

      setFormData({
        name: '',
        phone: '',
        email: '',
        treatment: '',
        date: '',
        time: '',
        message: '',
        website: ''
      });
      startedAtRef.current = Date.now();

      navigate('/thank-you', {
        state: {
          name: formData.name.trim(),
          treatment: formData.treatment,
          date: formData.date,
          type: 'appointment',
          leadId: createLeadId()
        }
      });
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInquiryChange = (e) => {
    if (!inquiryStartedRef.current) {
      inquiryStartedRef.current = true;
      trackEvent('form_start', { form_name: 'quick_inquiry_form' });
    }

    setInquiryData({
      ...inquiryData,
      [e.target.name]: e.target.value
    });
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setInquiryError('');

    if (!inquiryData.name.trim() || !inquiryData.email.trim() || !inquiryData.message.trim()) {
      setInquiryError('Please fill in all required fields.');
      return;
    }

    setIsInquirySubmitting(true);

    try {
      await sendContactEmail({
        name: inquiryData.name,
        email: inquiryData.email,
        phone: inquiryData.phone,
        message: inquiryData.message,
        website: inquiryData.website,
        type: 'quick-inquiry',
        startedAt: startedAtRef.current
      });

      setInquiryData({
        name: '',
        email: '',
        phone: '',
        message: '',
        website: ''
      });
      startedAtRef.current = Date.now();

      navigate('/thank-you', {
        state: {
          name: inquiryData.name.trim(),
          type: 'quick-inquiry',
          leadId: createLeadId()
        }
      });
    } catch (error) {
      setInquiryError(error.message);
    } finally {
      setIsInquirySubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - Book Appointment | Aceasis Aesthetic Solution</title>
        <meta
          name="description"
          content="Book your appointment at Aceasis Aesthetic Solution. Visit us at Ramtanu Lahiri Road, New Alipore, Kolkata. Call 9674188313 for consultations."
        />
      </Helmet>

      <Header />

      <div className="pt-20">
        <section className="py-20 bg-gradient-to-br from-amber-50 via-white to-rose-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Get in <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">Touch</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Book your consultation or reach out to us with any questions. We're here to help you on your beauty journey.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-2xl shadow-xl p-8"
              >
                <h2 className="text-3xl font-bold mb-6">Book Your Appointment</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      value={formData.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                      placeholder="Enter your phone number"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label htmlFor="treatment" className="block text-sm font-semibold text-gray-700 mb-2">
                      Treatment of Interest *
                    </label>
                    <select
                      id="treatment"
                      name="treatment"
                      value={formData.treatment}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                    >
                      <option value="">Select a treatment</option>
                      <optgroup label="Hair Treatments">
                        {treatments.filter(t => t.category === 'hair').map(t => (
                          <option key={t.id} value={t.shortName}>{t.shortName}</option>
                        ))}
                      </optgroup>
                      <optgroup label="Skin Treatments">
                        {treatments.filter(t => t.category === 'skin').map(t => (
                          <option key={t.id} value={t.shortName}>{t.shortName}</option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="time" className="block text-sm font-semibold text-gray-700 mb-2">
                        Preferred Time
                      </label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                      >
                        <option value="">Select time</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="2:00 PM">2:00 PM</option>
                        <option value="3:00 PM">3:00 PM</option>
                        <option value="4:00 PM">4:00 PM</option>
                        <option value="5:00 PM">5:00 PM</option>
                        <option value="6:00 PM">6:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                      Additional Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                      placeholder="Any specific concerns or questions?"
                    />
                  </div>

                  {submitError && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      {submitError}
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white py-6 text-lg"
                  >
                    {isSubmitting && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                    {isSubmitting ? 'Sending...' : 'Book Appointment'}
                  </Button>
                </form>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-600 to-rose-600 flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-1">Address</p>
                        <p className="text-gray-600">
                          Ramtanu Lahiri Road, New Alipore,<br />
                          Kolkata 700053, West Bengal
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-600 to-rose-600 flex items-center justify-center flex-shrink-0">
                        <Phone className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-1">Phone</p>
                        <a href="tel:9674188313" className="text-amber-600 hover:text-amber-700 font-medium">
                          9674188313
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-600 to-rose-600 flex items-center justify-center flex-shrink-0">
                        <Clock className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 mb-1">Hours of Operation</p>
                        <p className="text-gray-600">
                          Monday - Saturday: 10:00 AM - 8:00 PM<br />
                          Sunday: 10:00 AM - 6:00 PM
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button
                    asChild
                    className="w-full mt-6 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white"
                  >
                    <a href="https://wa.me/919674188313" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-5 w-5 mr-2" />
                      WhatsApp Us Now
                    </a>
                  </Button>
                </div>

                <div className="bg-white rounded-2xl shadow-xl overflow-hidden h-80">
                  <iframe
                    src="https://www.openstreetmap.org/export/embed.html?bbox=88.32663774490358%2C22.510372771931515%2C88.35313320159913%2C22.525527228068485&layer=mapnik&marker=22.51795%2C88.33988547325134"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    title="Aceasis Aesthetic Solution Location - Ramtanu Lahiri Road, New Alipore, Kolkata"
                  />
                </div>

                <div className="bg-gradient-to-br from-amber-50 to-rose-50 rounded-2xl shadow-xl p-8">
                  <h3 className="text-2xl font-bold mb-4">Quick Inquiry</h3>
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="inquiry-website">Website</label>
                      <input
                        type="text"
                        id="inquiry-website"
                        name="website"
                        value={inquiryData.website}
                        onChange={handleInquiryChange}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    <input
                      type="text"
                      name="name"
                      value={inquiryData.name}
                      onChange={handleInquiryChange}
                      placeholder="Your Name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                    />
                    <input
                      type="email"
                      name="email"
                      value={inquiryData.email}
                      onChange={handleInquiryChange}
                      placeholder="Your Email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={inquiryData.phone}
                      onChange={handleInquiryChange}
                      placeholder="Your Phone (optional)"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                    />
                    <textarea
                      name="message"
                      value={inquiryData.message}
                      onChange={handleInquiryChange}
                      placeholder="Your Message"
                      rows={4}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                    />

                    {inquiryError && (
                      <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {inquiryError}
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={isInquirySubmitting}
                      className="w-full bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white"
                    >
                      {isInquirySubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {isInquirySubmitting ? 'Sending...' : 'Send Inquiry'}
                    </Button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default ContactPage;