import { motion } from 'motion/react';
import { MapPin, Phone, Clock, MessageCircle, Navigation } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    content: 'Vibhuti Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
    action: 'Get Directions',
    link: 'https://www.google.com/maps/dir//Clinica+Skin,+Hair,+Aesthetic+%26+Dental+Clinic+Vibhuti+Khand+Gomti+Nagar+Lucknow/@26.8609163,81.0089999,17z',
  },
  {
    icon: Phone,
    title: 'Call Us',
    content: '+91 96216 00000',
    action: 'Call Now',
    link: 'tel:+919621600000',
  },
  {
    icon: Clock,
    title: 'Working Hours',
    content: 'Mon - Sat: 10:00 AM - 08:00 PM',
    subContent: 'Sunday: By Appointment Only',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-secondary/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-8 leading-tight">
              Let's Start Your <span className="text-highlight italic">Journey</span>
            </h2>
            <p className="text-lg text-gray-600 mb-12">
              Have questions or ready to book? Reach out to us through any of these channels. We're here to help you shine.
            </p>

            <div className="space-y-8 mb-12">
              {contactInfo.map((info, i) => (
                <div key={i} className="flex items-start space-x-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-highlight shadow-sm flex-shrink-0">
                    <info.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{info.title}</h4>
                    <p className="text-gray-600 mb-2">{info.content}</p>
                    {info.subContent && <p className="text-sm text-gray-500">{info.subContent}</p>}
                    {info.action && (
                      <a 
                        href={info.link} 
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center text-highlight text-sm font-bold uppercase tracking-wider hover:underline"
                      >
                        <Navigation size={14} className="mr-2" />
                        {info.action}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://wa.me/919621600000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-3 bg-[#25D366] text-white p-6 rounded-[2rem] font-bold shadow-xl shadow-green-100 transition-all w-full md:w-auto md:inline-flex md:px-12"
            >
              <MessageCircle size={24} />
              <span className="text-lg">Chat with us on WhatsApp</span>
            </motion.a>
          </motion.div>

          {/* Right: Map */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative h-[500px] lg:h-auto min-h-[400px]"
          >
            <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3558.916428543883!2d81.00642497522312!3d26.860916276677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be3ff16204e35%3A0xddc53b814078f553!2sClinica%20Skin%2C%20Hair%2C%20Aesthetic%20%26%20Dental%20Clinic%20%7C%20Acne%2C%20Pigmentation%2C%20Laser%20%7C%20Vibhuti%20Khand%20%7C%20Gomti%20Nagar%20Lucknow!5e0!3m2!1sen!2sin!4v1712567413000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                title="Clinica Location"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
