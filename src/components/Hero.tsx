import { motion } from 'motion/react';
import { MessageCircle, Phone, Star, Calendar, CheckCircle, Award } from 'lucide-react';

export default function Hero() {
  const features = [
    'Expert Doctor Care',
    'Hygienic & Safe',
    'US-FDA Approved Tech',
    'Personalized Plans'
  ];

  return (
    <section id="home" className="relative pt-24 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-teal-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 sm:space-y-8"
        >
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-md">
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-semibold text-gray-900">
              5.0 Rating
            </span>
            <span className="text-sm text-gray-600">
              • 500+ Reviews
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-gray-900 leading-tight">
            Your Smile, Our <span className="text-accent italic">Masterpiece.</span><br />
            Expert Care for <span className="text-accent italic">Skin & Hair.</span>
          </h1>
          
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
            Lucknow's premier destination for Smile Makeovers, Advanced Skin Treatments, and Hair Restoration. Experience the perfect blend of health and aesthetics.
          </p>

          <div className="flex flex-wrap gap-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100"
              >
                <CheckCircle className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-gray-700">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#book"
              className="flex items-center justify-center space-x-2 bg-accent text-white px-8 py-4 rounded-xl hover:bg-accent-dark transition-all duration-200 shadow-lg hover:shadow-xl font-semibold"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Appointment</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="tel:+919621600000"
              className="flex items-center justify-center space-x-2 bg-white text-accent px-8 py-4 rounded-xl hover:bg-gray-50 transition-colors duration-200 shadow-md border-2 border-accent font-semibold"
            >
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mt-10 lg:mt-0"
        >
          <div className="rounded-3xl overflow-hidden shadow-2xl relative border-8 border-white">
            <img
              src="https://picsum.photos/seed/clinic-aesthetic/800/1000"
              alt="Modern Aesthetic Clinic"
              className="w-full h-80 sm:h-96 md:h-[550px] object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
          </div>
          
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-teal-50 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">
                  5k+
                </p>
                <p className="text-sm text-gray-600">Happy Patients</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 hidden sm:block"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                <CheckCircle size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Safety First</p>
                <p className="text-sm font-bold text-gray-900">100% Hygienic</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
