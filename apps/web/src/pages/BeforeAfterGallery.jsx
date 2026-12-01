import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { Button } from '@/components/ui/button';

const BeforeAfterGallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const galleryItems = [
    {
      id: 1,
      category: 'hair',
      title: 'PRP Hair Treatment Results',
      beforeImage: 'https://images.unsplash.com/photo-1587225438173-701d7edc94f9',
      afterImage: 'https://images.unsplash.com/photo-1636708115148-cbfceb838f3f',
      description: 'Significant hair regrowth after 6 PRP sessions'
    },
    {
      id: 2,
      category: 'hair',
      title: 'GFC Therapy Transformation',
      beforeImage: 'https://images.unsplash.com/photo-1636708115148-cbfceb838f3f',
      afterImage: 'https://images.unsplash.com/photo-1590540179852-2110a54f813a',
      description: 'Improved density and coverage with GFC treatment'
    },
    {
      id: 3,
      category: 'hair',
      title: 'Stem Cell Hair Restoration',
      beforeImage: 'https://images.unsplash.com/photo-1590540179852-2110a54f813a',
      afterImage: 'https://images.unsplash.com/photo-1587225438173-701d7edc94f9',
      description: 'Dramatic improvement in hair volume and thickness'
    },
    {
      id: 4,
      category: 'skin',
      title: 'Laser Hair Removal Results',
      beforeImage: 'https://images.unsplash.com/photo-1452223355713-db7fc5eed0b9',
      afterImage: 'https://images.unsplash.com/photo-1552693673-1bf958298935',
      description: 'Smooth, hair-free skin after laser treatment'
    },
    {
      id: 5,
      category: 'skin',
      title: 'HydraFacial Glow',
      beforeImage: 'https://images.unsplash.com/photo-1552693673-1bf958298935',
      afterImage: 'https://images.unsplash.com/photo-1655655367617-ffe4910a34a9',
      description: 'Radiant, glowing skin after HydraFacial treatment'
    },
    {
      id: 6,
      category: 'skin',
      title: 'Acne Scar Reduction',
      beforeImage: 'https://images.unsplash.com/photo-1452223355713-db7fc5eed0b9',
      afterImage: 'https://images.unsplash.com/photo-1655655367617-ffe4910a34a9',
      description: 'Significant reduction in acne scars and improved texture'
    },
    {
      id: 7,
      category: 'skin',
      title: 'Pigmentation Treatment',
      beforeImage: 'https://images.unsplash.com/photo-1452223355713-db7fc5eed0b9',
      afterImage: 'https://images.unsplash.com/photo-1552693673-1bf958298935',
      description: 'Even skin tone achieved with pigmentation treatment'
    },
    {
      id: 8,
      category: 'skin',
      title: 'HIFU Skin Tightening',
      beforeImage: 'https://images.unsplash.com/photo-1552693673-1bf958298935',
      afterImage: 'https://images.unsplash.com/photo-1655655367617-ffe4910a34a9',
      description: 'Lifted, firmer skin with HIFU treatment'
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>Before & After Gallery - Real Treatment Results | Aceasis Aesthetic Solution</title>
        <meta
          name="description"
          content="View real before and after photos of our hair and skin treatments. See the transformative results achieved by our clients at Aceasis Aesthetic Solution."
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
                Before & <span className="bg-gradient-to-r from-amber-600 to-rose-600 bg-clip-text text-transparent">After</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                Witness the incredible transformations achieved through our advanced treatments. 
                Real patients, real results.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <Button
                  onClick={() => setActiveCategory('all')}
                  variant={activeCategory === 'all' ? 'default' : 'outline'}
                  className={activeCategory === 'all' 
                    ? 'bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white'
                    : 'border-2 border-amber-600 text-amber-600 hover:bg-amber-50'
                  }
                >
                  All Results
                </Button>
                <Button
                  onClick={() => setActiveCategory('hair')}
                  variant={activeCategory === 'hair' ? 'default' : 'outline'}
                  className={activeCategory === 'hair' 
                    ? 'bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white'
                    : 'border-2 border-amber-600 text-amber-600 hover:bg-amber-50'
                  }
                >
                  Hair Treatments
                </Button>
                <Button
                  onClick={() => setActiveCategory('skin')}
                  variant={activeCategory === 'skin' ? 'default' : 'outline'}
                  className={activeCategory === 'skin' 
                    ? 'bg-gradient-to-r from-amber-600 to-rose-600 hover:from-amber-700 hover:to-rose-700 text-white'
                    : 'border-2 border-amber-600 text-amber-600 hover:bg-amber-50'
                  }
                >
                  Skin Treatments
                </Button>
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <BeforeAfterSlider
                    beforeImage={item.beforeImage}
                    afterImage={item.afterImage}
                    title={item.title}
                  />
                  <p className="text-center text-gray-700 mt-4 font-medium">
                    {item.description}
                  </p>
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
                Ready for Your Own Transformation?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Join hundreds of satisfied clients who have achieved their beauty goals with us.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 text-lg px-8 py-6"
              >
                <a href="https://wa.me/919674257567" target="_blank" rel="noopener noreferrer">
                  Book Your Consultation
                </a>
              </Button>
            </motion.div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default BeforeAfterGallery;