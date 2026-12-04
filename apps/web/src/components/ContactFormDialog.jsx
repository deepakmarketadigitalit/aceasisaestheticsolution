import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAllTreatments } from '@/data/treatments';
import { sendContactEmail } from '@/lib/contactApi';
import { createLeadId, trackEvent } from '@/lib/gtm';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const ContactFormDialog = ({ open, onOpenChange, treatmentName = '' }) => {
  const navigate = useNavigate();
  const treatments = getAllTreatments();
  const startedAtRef = useRef(Date.now());
  const formStartedRef = useRef(false);

  const createEmptyForm = () => ({
    name: '',
    phone: '',
    email: '',
    treatment: '',
    message: '',
    website: '',
  });

  const [formData, setFormData] = useState(createEmptyForm);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (open) {
      setFormData({
        name: '',
        phone: '',
        email: '',
        treatment: '',
        message: '',
        website: '',
      });
      setErrorMessage('');
      startedAtRef.current = Date.now();
      formStartedRef.current = false;

      trackEvent('form_open', {
        form_name: 'consultation_dialog',
        treatment: treatmentName || '',
      });
    }
  }, [open, treatmentName]);

  const handleChange = (e) => {
    if (!formStartedRef.current) {
      formStartedRef.current = true;
      trackEvent('form_start', {
        form_name: 'consultation_dialog',
        treatment: treatmentName || '',
      });
    }

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (
      !formData.name.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      !formData.treatment ||
      !formData.message.trim()
    ) {
      setErrorMessage('Please fill in all the fields.');
      return;
    }

    setIsSending(true);

    try {
      await sendContactEmail({
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        treatment: formData.treatment,
        message: formData.message,
        website: formData.website,
        startedAt: startedAtRef.current,
        type: 'enquiry',
      });

      setFormData(createEmptyForm());
      onOpenChange(false);

      navigate('/thank-you', {
        state: {
          name: formData.name.trim(),
          treatment: formData.treatment,
          type: 'enquiry',
          leadId: createLeadId(),
        },
      });
    } catch (error) {
      setErrorMessage(error.message);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-lg max-h-[90vh] overflow-y-auto bg-white text-gray-900 border-gray-200">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-900">
            Book a Consultation
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            Fill in your details and our team will get back to you shortly about {treatmentName || 'your treatment'}.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="enquiry-website">Website</label>
            <input
              type="text"
              id="enquiry-website"
              name="website"
              value={formData.website}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="enquiry-name" className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                id="enquiry-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="enquiry-phone" className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                id="enquiry-phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="enquiry-email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="enquiry-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
                placeholder="Enter your email address"
              />
            </div>

            <div>
              <label htmlFor="enquiry-treatment" className="block text-sm font-semibold text-gray-700 mb-2">
                Treatment of Interest *
              </label>
              <select
                id="enquiry-treatment"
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
          </div>

          <div>
            <label htmlFor="enquiry-message" className="block text-sm font-semibold text-gray-700 mb-2">
              Additional Message *
            </label>
            <textarea
              id="enquiry-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={3}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-600 focus:border-transparent text-gray-900 bg-white"
              placeholder="Any specific concerns or questions?"
            />
          </div>

          {errorMessage && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {errorMessage}
            </div>
          )}

          <Button
            type="submit"
            disabled={isSending}
            className="w-full bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white py-6 text-lg"
          >
            {isSending && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
            {isSending ? 'Sending...' : 'Submit Enquiry'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ContactFormDialog;
