import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Briefcase } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const TeamPage = () => {
  const team = [
    {
      id: 1,
      name: 'Dr. Priya Sharma',
      image: 'https://images.unsplash.com/photo-1664958884838-705b1518406f'
    },
    {
      id: 2,
      name: 'Dr. Rajesh Kumar',
      image: 'https://images.unsplash.com/photo-1552693673-1bf958298935'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Expert Team - Certified Dermatologists | Aceasis Aesthetic Solution</title>
        <meta
          name="description"
          content="Meet our team of experienced, certified dermatologists and aesthetic specialists. Expert care from qualified professionals at Aceasis Aesthetic Solution, Kolkata."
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
              className="text-center mb-16"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Meet Our <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">Expert Team</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our team of highly qualified dermatologists and aesthetic specialists are dedicated 
                to providing you with world-class care and exceptional results.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {team.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-96 overflow-hidden">
                    <img
                      src={member.image}
                      alt={`${member.name}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                      <h2 className="text-3xl font-bold text-white">{member.name}</h2>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="text-4xl font-bold mb-6">
                Why Choose Our <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">Team?</span>
              </h2>
              
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="bg-gradient-to-br from-amber-50 to-white rounded-xl p-6 shadow-lg">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-amber-600 to-rose-600 flex items-center justify-center">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Certified Experts</h3>
                  <p className="text-gray-600">
                    All our doctors are certified by recognized medical boards with advanced training
                  </p>
                </div>

                <div className="bg-gradient-to-br from-rose-50 to-white rounded-xl p-6 shadow-lg">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-amber-600 to-rose-600 flex items-center justify-center">
                    <Briefcase className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Extensive Experience</h3>
                  <p className="text-gray-600">
                    Decades of combined experience in aesthetic medicine
                  </p>
                </div>

                <div className="bg-gradient-to-br from-amber-50 to-white rounded-xl p-6 shadow-lg">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-amber-600 to-rose-600 flex items-center justify-center">
                    <Award className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">Patient-Centric Care</h3>
                  <p className="text-gray-600">
                    Personalized treatment plans focused on your unique goals
                  </p>
                </div>
              </div>
            </motion.div>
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
                Consult with Our Experts
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Schedule a personalized consultation with our specialists to discuss your concerns and goals.
              </p>
              <a
                href="https://wa.me/919674188313"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white text-gray-900 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Book Consultation
              </a>
            </motion.div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default TeamPage;