import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TreatmentCard from '@/components/TreatmentCard';
import { getTreatmentsByCategory } from '@/data/treatments';

const SkinTreatmentsPage = () => {
  const skinTreatments = getTreatmentsByCategory('skin');

  return (
    <>
      <Helmet>
        <title>Skin Treatments - Laser, HydraFacial, Peels & More | Aceasis Aesthetic Solution</title>
        <meta
          name="description"
          content="Professional skin treatments in Kolkata including laser hair removal, HydraFacial, chemical peels, acne treatment, pigmentation removal, HIFU, Botox, and more."
        />
      </Helmet>

      <Header />

      <div className="pt-20">
        <section className="relative py-20 bg-gradient-to-br from-rose-50 via-white to-amber-50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Skin <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">Treatments</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transform your skin with our comprehensive range of advanced treatments. 
                From rejuvenation to problem-solving, we have the perfect solution for you.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skinTreatments.map((treatment, index) => (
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

        <section className="py-16 bg-gradient-to-r from-rose-600 to-amber-600">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Get Your Personalized Skin Analysis
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Our experts will assess your skin and recommend the best treatment plan for your unique needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://wa.me/919674188313"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-white text-gray-900 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Schedule Skin Analysis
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

export default SkinTreatmentsPage;