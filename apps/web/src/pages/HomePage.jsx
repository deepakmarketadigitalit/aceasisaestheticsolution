import React from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Shield, Award, Heart, Star, ArrowRight, Users, Microscope } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TestimonialCard from '@/components/TestimonialCard';
const HomePage = () => {
  const navigate = useNavigate();
  const features = [{
    icon: Microscope,
    title: 'Advanced Laser & FDA-approved Technologies',
    description: 'State-of-the-art equipment ensuring safe and effective treatments'
  }, {
    icon: Award,
    title: 'Experienced & Certified Professionals',
    description: 'Expert dermatologists and trained specialists'
  }, {
    icon: Shield,
    title: 'Safe, Hygienic & Modern Clinic Setup',
    description: 'World-class facilities maintaining highest standards'
  }, {
    icon: Heart,
    title: 'Affordable Packages & Festive Offers',
    description: 'Quality treatments at competitive prices'
  }, {
    icon: Users,
    title: 'Personalized Consultation & Aftercare',
    description: 'Customized treatment plans and dedicated support'
  }];
  const testimonials = [{
    name: 'Priya Sharma',
    treatment: 'Hair Loss Treatment',
    text: 'Amazing results! My hair fall reduced significantly after just 3 sessions. The team is professional and caring.',
    rating: 5
  }, {
    name: 'Rajesh Kumar',
    treatment: 'Laser Hair Removal',
    text: 'Best clinic in Kolkata for laser treatments. Clean, modern facility with experienced doctors. Highly recommended!',
    rating: 5
  }, {
    name: 'Ananya Das',
    treatment: 'HydraFacial',
    text: 'My skin has never looked better! The HydraFacial gave me instant glow. Worth every penny.',
    rating: 5
  }, {
    name: 'Vikram Mehta',
    treatment: 'Acne Scar Treatment',
    text: 'Years of acne scars reduced dramatically. The personalized treatment plan really works. Thank you Aceasis!',
    rating: 5
  }];
  return <>
      <Helmet>
        <title>Aceasis Aesthetic Solution - Best Hair & Skin Clinic in Kolkata</title>
        <meta name="description" content="Premier hair and skin clinic in Kolkata offering advanced treatments including hair loss care, laser hair removal, HydraFacial, and more. FDA-approved technologies with experienced professionals." />
      </Helmet>

      <Header />

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://horizons-cdn.hostinger.com/04bd0ed0-1cd2-4ac9-8409-bbccd0b34e0f/cosmetic-aesthetic-clinic-near-surbiton-R2Vze.jpg" alt="Luxurious aesthetic clinic interior with modern treatment facilities" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-white">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className="max-w-3xl">
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: 0.2,
            duration: 0.8
          }} className="flex items-center gap-2 mb-6">
              <Sparkles className="h-6 w-6 text-amber-400" />
              <span className="text-amber-400 font-semibold uppercase tracking-wider">
                Best Hair & Skin Clinic in Kolkata
              </span>
            </motion.div>

            <motion.h1 initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4,
            duration: 0.8
          }} className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Reveal Your Confidence.
              <br />
              <span className="bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">
                Redefine Your Beauty.
              </span>
            </motion.h1>

            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.6,
            duration: 0.8
          }} className="text-xl md:text-2xl mb-8 text-gray-200">
              Advanced aesthetic treatments with FDA-approved technologies for your hair and skin transformation.
            </motion.p>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.8,
            duration: 0.8
          }}>
              <Button onClick={() => navigate('/contact')} size="lg" className="bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white text-lg px-8 py-6 group">
                Book Your Consultation Today!
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      <section className="py-16 bg-gradient-to-br from-cream-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">Aceasis Aesthetic Solution</span>
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Welcome to Aceasis Aesthetic Solution, Kolkata's premier destination for advanced hair and skin treatments. 
              We combine cutting-edge FDA-approved technologies with the expertise of certified professionals to deliver 
              exceptional results. Our state-of-the-art clinic provides a safe, hygienic, and comfortable environment where 
              your beauty transformation journey begins.
            </p>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6,
          delay: 0.2
        }} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-center bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">
              Our Mission
            </h3>
            <p className="text-gray-700 text-center leading-relaxed">
              To empower individuals to look and feel their best through personalized, scientifically-backed aesthetic 
              treatments. We are committed to excellence, safety, and delivering natural-looking results that enhance 
              your confidence and well-being.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">Treatments</span>
            </h2>
            <p className="text-xl text-gray-600">Explore our comprehensive range of advanced treatments</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} onClick={() => navigate('/hair-treatments')} className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer h-80">
              <img src="https://horizons-cdn.hostinger.com/04bd0ed0-1cd2-4ac9-8409-bbccd0b34e0f/45-rBr0T.jpg" alt="Advanced hair restoration treatments" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">Hair Treatments</h3>
                <p className="text-gray-200 mb-4">Hair Loss, Scalp Health, Hair Care & More</p>
                <Button className="bg-white text-gray-900 hover:bg-amber-400 hover:text-white">
                  Explore Hair Treatments
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: 20
          }} whileInView={{
            opacity: 1,
            x: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} onClick={() => navigate('/skin-treatments')} className="group relative overflow-hidden rounded-2xl shadow-xl cursor-pointer h-80">
              <img src="https://images.unsplash.com/photo-1552693673-1bf958298935" alt="Professional skin rejuvenation treatments" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-3xl font-bold text-white mb-2">Skin Treatments</h3>
                <p className="text-gray-200 mb-4">Laser, HydraFacial, Peels & More</p>
                <Button className="bg-white text-gray-900 hover:bg-rose-400 hover:text-white">
                  Explore Skin Treatments
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-amber-50 via-rose-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">Aceasis?</span>
            </h2>
            <p className="text-xl text-gray-600">Excellence in every aspect of your care</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-amber-600 to-rose-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>)}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }} className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Our <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-600">Real results, real satisfaction</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => <TestimonialCard key={index} {...testimonial} />)}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-amber-600 via-rose-600 to-amber-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.6
        }}>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Look?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Book your personalized consultation today and take the first step towards your beauty goals.
            </p>
            <Button onClick={() => navigate('/contact')} size="lg" className="bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-6 group">
              Book Your Consultation Today!
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>;
};
export default HomePage;