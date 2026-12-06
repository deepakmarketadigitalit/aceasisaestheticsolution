import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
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
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Advanced hair restoration and regeneration treatments using cutting-edge technologies. 
                Restore your confidence with our scientifically proven solutions.
              </p>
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