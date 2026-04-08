import { motion } from 'motion/react';
import { Shield, Clock, Users, Award, Heart, Sparkles } from 'lucide-react';

const reasons = [
  {
    title: 'Expert Specialists',
    description: 'Our team consists of highly qualified doctors with years of experience in dental and aesthetic medicine.',
    icon: Users,
  },
  {
    title: 'Advanced Technology',
    description: 'We use US-FDA approved technology and the latest medical advancements for all our treatments.',
    icon: Sparkles,
  },
  {
    title: 'Safety & Hygiene',
    description: 'We maintain the highest standards of sterilization and hygiene to ensure your safety at all times.',
    icon: Shield,
  },
  {
    title: 'Patient-Centered Care',
    description: 'Your comfort and satisfaction are our top priorities. We provide personalized care tailored to you.',
    icon: Heart,
  },
  {
    title: 'Timely Appointments',
    description: 'We value your time. Our efficient scheduling ensures minimal wait times for all our patients.',
    icon: Clock,
  },
  {
    title: 'Award Winning Clinic',
    description: 'Recognized for excellence in patient care and clinical outcomes in Lucknow.',
    icon: Award,
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4"
          >
            Why Choose <span className="text-accent italic">Clinica?</span>
          </motion.h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the difference of patient-centered care and clinical excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-accent/20"
            >
              <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300">
                <reason.icon className="w-7 h-7 text-accent group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
