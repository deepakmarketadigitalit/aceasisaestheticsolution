import React from 'react';
import { Helmet } from 'react-helmet';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, Repeat, CheckCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { getTreatmentById } from '@/data/treatments';

const TreatmentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const treatment = getTreatmentById(id);

  if (!treatment) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Treatment Not Found</h2>
            <Button onClick={() => navigate('/')}>Return to Home</Button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{treatment.name} - Aceasis Aesthetic Solution</title>
        <meta name="description" content={treatment.detailedDescription} />
      </Helmet>

      <Header />

      <div className="pt-20">
        <section className="relative py-12 bg-gradient-to-br from-amber-50 to-rose-50">
          <div className="container mx-auto px-4">
            <Button
              onClick={() => navigate(-1)}
              variant="ghost"
              className="mb-6 hover:bg-white/50"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  {treatment.name}
                </h1>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                  {treatment.detailedDescription}
                </p>

                <div className="bg-white rounded-xl p-6 shadow-lg mb-8">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-r from-amber-600 to-rose-600 flex items-center justify-center">
                        <Clock className="h-6 w-6 text-white" />
                      </div>
                      <p className="text-sm text-gray-600 mb-1">Duration</p>
                      <p className="font-semibold text-gray-900">{treatment.duration}</p>
                    </div>
                    <div className="text-center">
                      <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-r from-amber-600 to-rose-600 flex items-center justify-center">
                        <Repeat className="h-6 w-6 text-white" />
                      </div>
                      <p className="text-sm text-gray-600 mb-1">Sessions</p>
                      <p className="font-semibold text-gray-900">{treatment.sessions}</p>
                    </div>
                  </div>
                </div>

                <div className="grid gap-4">
                  <Button
                    onClick={() => navigate('/contact')}
                    size="lg"
                    className="w-full bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white"
                  >
                    <Phone className="h-5 w-5 mr-2" />
                    Book Now
                  </Button>

                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full border-2 border-amber-600 text-amber-600 hover:bg-amber-50"
                  >
                    <a href="https://wa.me/919674257567" target="_blank" rel="noopener noreferrer">
                      <Phone className="h-5 w-5 mr-2" />
                      WhatsApp Consultation
                    </a>
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src={treatment.image}
                  alt={treatment.shortName}
                  className="w-full rounded-xl shadow-2xl mb-8"
                />
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
                    Benefits
                  </span>
                </h2>
                <ul className="space-y-4">
                  {treatment.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-3xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
                    Procedure
                  </span>
                </h2>
                <ol className="space-y-4">
                  {treatment.procedure.map((step, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-amber-600 to-rose-600 text-white flex items-center justify-center font-bold text-sm">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold mb-4">
                Before & <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">After</span>
              </h2>
              <p className="text-xl text-gray-600">See the transformative results</p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              <BeforeAfterSlider
                beforeImage={treatment.beforeImage}
                afterImage={treatment.afterImage}
                title={treatment.shortName}
              />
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
                Ready to Get Started?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Book your consultation today and take the first step towards your transformation.
              </p>
              <Button
                onClick={() => navigate('/contact')}
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-6"
              >
                Book Your Appointment
              </Button>
            </motion.div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default TreatmentDetail;