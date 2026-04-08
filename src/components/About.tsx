import { motion } from 'motion/react';
import { ShieldCheck, UserCheck, Heart, Award } from 'lucide-react';

const features = [
  { icon: UserCheck, text: 'Expert Doctor Care' },
  { icon: Heart, text: 'Women-Owned Clinic' },
  { icon: ShieldCheck, text: 'Hygienic & Safe' },
  { icon: Award, text: 'US-FDA Approved Tech' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-secondary/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image Grid */}
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl"
            >
              <img 
                src="https://picsum.photos/seed/doctor-care/800/1000" 
                alt="Doctor at Clinica" 
                className="w-full h-auto object-cover aspect-[4/5]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-10 -right-10 w-2/3 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white hidden md:block"
            >
              <img 
                src="https://picsum.photos/seed/clinic-interior/600/400" 
                alt="Clinic Interior" 
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Decorative Circle */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-2xl -z-10" />
          </div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-8 leading-tight">
              Where Science Meets <span className="text-highlight italic">Artistry.</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              At Clinica, we believe that every individual possesses a unique beauty. Our mission is to enhance your natural features using the latest medical advancements and a gentle, personalized touch.
            </p>

            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Located in the heart of Gomti Nagar, Lucknow, our boutique clinic offers a serene environment where your comfort and safety are our top priorities. We are proud to be a women-owned, LGBTQ+ friendly space.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-highlight shadow-sm">
                    <feature.icon size={20} />
                  </div>
                  <span className="font-semibold text-gray-800 text-sm">{feature.text}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center space-x-6 p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="flex-shrink-0">
                <img 
                  src="https://picsum.photos/seed/doctor-profile/100/100" 
                  alt="Dr. Profile" 
                  className="w-16 h-16 rounded-full object-cover border-2 border-highlight"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h4 className="font-serif font-bold text-gray-900">Dr. Ananya Singh</h4>
                <p className="text-sm text-gray-500">Lead Dermatologist & Aesthetician</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
