import { motion } from 'motion/react';
import { Smile, Sparkles, Zap, HeartPulse, Scissors, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Dental Implants',
    description: 'Permanent, natural-looking solutions for missing teeth using world-class implant systems.',
    icon: Smile,
  },
  {
    title: 'Smile Makeover',
    description: 'Transform your smile with veneers, crowns, and digital smile design for a perfect look.',
    icon: Sparkles,
  },
  {
    title: 'Orthodontics',
    description: 'Invisible aligners and modern braces to straighten your teeth comfortably and discreetly.',
    icon: Zap,
  },
  {
    title: 'Skin Rejuvenation',
    description: 'Advanced facials, chemical peels, and laser treatments for glowing, youthful skin.',
    icon: HeartPulse,
  },
  {
    title: 'Hair Transplant',
    description: 'FUE and DHT techniques for natural hair restoration with high density and success rates.',
    icon: Scissors,
  },
  {
    title: 'Root Canal (RCT)',
    description: 'Painless, single-visit root canal treatments using advanced rotary endodontics.',
    icon: Zap,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4"
          >
            Our <span className="text-accent italic">Services</span>
          </motion.h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive dental and aesthetic care solutions tailored to your unique needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-accent/20"
            >
              <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300">
                <service.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#book" className="inline-flex items-center text-accent font-bold hover:text-accent-dark transition-colors">
                <span>Learn More</span>
                <ArrowRight size={18} className="ml-2" />
              </a>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#book"
            className="inline-flex items-center space-x-2 bg-accent text-white px-8 py-4 rounded-xl hover:bg-accent-dark transition-colors duration-200 shadow-lg hover:shadow-xl font-semibold"
          >
            <span>View All Services</span>
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
