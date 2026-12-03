import React, { useState } from 'react';
import { MessageCircle, Send, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import ContactFormDialog from '@/components/ContactFormDialog';

const TreatmentCard = ({ treatment }) => {
  const [contactOpen, setContactOpen] = useState(false);

  const whatsappUrl = `https://wa.me/919674188313?text=${encodeURIComponent(
    `Hi, I would like to know more about ${treatment.shortName}.`
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={treatment.image}
          alt={treatment.shortName}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white mb-1">{treatment.shortName}</h3>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 mb-6 line-clamp-3">{treatment.description}</p>

        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <Button
              asChild
              className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white"
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp
              </a>
            </Button>

            <Button
              asChild
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white"
            >
              <a href="tel:+919674188313">
                <Phone className="mr-2 h-4 w-4" />
                Call Now
              </a>
            </Button>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => setContactOpen(true)}
            className="w-full border-amber-600 text-amber-700 hover:bg-amber-50 hover:text-amber-800"
          >
            <Send className="mr-2 h-4 w-4" />
            Contact Form
          </Button>
        </div>
      </div>

      <ContactFormDialog
        open={contactOpen}
        onOpenChange={setContactOpen}
        treatmentName={treatment.shortName}
      />
    </motion.div>
  );
};

export default TreatmentCard;