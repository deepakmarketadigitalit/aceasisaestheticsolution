import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Facebook, Instagram, MessageCircle, Phone, Star } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TreatmentCard from '@/components/TreatmentCard';
import { getTreatmentsByCategory } from '@/data/treatments';

const HairTreatmentsPage = () => {
  const hairTreatments = getTreatmentsByCategory('hair');

  return (
    <>
      <Helmet>
        <title>Hair Treatments - Hair Loss, Scalp Health, Hair Care & Thinning | Aceasis Aesthetic Solution</title>
        <meta
          name="description"
          content="Advanced hair and scalp treatments in Kolkata including hair loss treatment, scalp health care, hair care, and hair thinning solutions. Expert care at Aceasis Aesthetic Solution."
        />
      </Helmet>

      <Header />

      <div className="pt-20">
        <section className="relative py-20 bg-gradient-to-br from-amber-50 via-white to-rose-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Hair <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">Treatments</span>
              </h1>
              <div className="flex flex-col items-center gap-5">
                <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-amber-200 bg-white/80 px-5 py-2.5 shadow-sm backdrop-blur">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-base font-bold shadow-sm ring-1 ring-gray-200">
                    <span className="bg-gradient-to-r from-blue-500 via-red-500 to-amber-500 bg-clip-text text-transparent">G</span>
                  </span>
                  <span className="flex items-center gap-0.5" aria-label="Rated 4.8 out of 5 stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                    ))}
                  </span>
                  <span className="text-sm font-semibold text-gray-900">4.8</span>
                  <span className="h-4 w-px bg-gray-200" />
                  <span className="text-sm font-medium text-gray-600">33+ Google reviews</span>
                </div>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Expert-led hair fall, hair thinning and scalp treatments in Kolkata — trusted by our patients for safe,
                  personalized hair restoration plans.{' '}
                  <Link
                    to="/contact"
                    className="font-semibold text-amber-700 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-rose-700"
                  >
                    Contact us
                  </Link>{' '}
                  for a consultation.
                </p>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href="https://www.facebook.com/aceasishairandskin"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Aceasis on Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1877F2] shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:bg-[#1877F2] hover:text-white"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href="https://www.instagram.com/aceasis_aesthetic/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Aceasis on Instagram"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-rose-600 shadow-sm ring-1 ring-gray-200 transition-all duration-300 hover:bg-gradient-to-r hover:from-amber-600 hover:to-rose-600 hover:text-white"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {hairTreatments.map((treatment, index) => (
                <motion.div
                  key={treatment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <TreatmentCard treatment={treatment} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-amber-600 to-rose-600">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Not Sure Which Treatment is Right for You?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Schedule a free consultation with our experts to get personalized recommendations.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://wa.me/919674188313"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-white text-gray-900 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Book Free Consultation
                </a>
                <a
                  href="tel:+919674188313"
                  className="inline-flex items-center justify-center border-2 border-white text-white font-semibold px-8 py-4 rounded-lg hover:bg-white hover:text-gray-900 transition-colors"
                >
                  <Phone className="h-5 w-5 mr-2" />
                  Call Now
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default HairTreatmentsPage;