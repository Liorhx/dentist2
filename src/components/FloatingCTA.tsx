import { motion } from 'motion/react';
import { MessageCircle, Calendar } from 'lucide-react';

export function WhatsAppButton() {
  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      href="https://wa.me/919621600000"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl shadow-green-500/20 md:bottom-8"
    >
      <MessageCircle size={28} />
    </motion.a>
  );
}

export function MobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-lg border-t border-gray-100 p-4 md:hidden">
      <div className="flex space-x-4">
        <a 
          href="https://wa.me/919621600000"
          className="flex-1 bg-[#25D366] text-white py-3 rounded-xl flex items-center justify-center space-x-2 font-bold shadow-lg shadow-green-100"
        >
          <MessageCircle size={20} />
          <span>WhatsApp</span>
        </a>
        <a 
          href="#book"
          className="flex-1 bg-accent text-white py-3 rounded-xl flex items-center justify-center space-x-2 font-bold shadow-lg shadow-accent/20"
        >
          <Calendar size={20} />
          <span>Book Now</span>
        </a>
      </div>
    </div>
  );
}
