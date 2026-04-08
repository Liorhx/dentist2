import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Star, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Smile Makeover Patient',
    content: 'The transformation of my smile is incredible. Dr. Ananya and her team are true artists. I feel so much more confident now!',
    rating: 5,
    image: 'https://picsum.photos/seed/p1/100/100',
  },
  {
    name: 'Rahul Verma',
    role: 'Skin Treatment Patient',
    content: 'Best aesthetic clinic in Lucknow. The advanced laser treatments worked wonders for my skin. Highly recommended for anyone seeking quality care.',
    rating: 5,
    image: 'https://picsum.photos/seed/p2/100/100',
  },
  {
    name: 'Sneha Kapoor',
    role: 'Hair Restoration Patient',
    content: 'Professional, hygienic, and results-oriented. The hair restoration process was smooth and the results are very natural.',
    rating: 5,
    image: 'https://picsum.photos/seed/p3/100/100',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-50 to-blue-50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4"
          >
            What Our <span className="text-accent italic">Patients Say</span>
          </motion.h2>
          <p className="text-lg text-gray-600">
            Real stories from real patients who transformed their lives at Clinica.
          </p>
        </div>

        <div className="relative min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-gray-100 relative"
            >
              <Quote className="absolute top-8 right-8 text-accent/10 w-24 h-24 -z-0" />
              
              <div className="relative z-10">
                <div className="flex text-yellow-400 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>
                
                <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 font-medium italic">
                  "{testimonials[current].content}"
                </p>
                
                <div className="flex items-center space-x-4">
                  <img 
                    src={testimonials[current].image} 
                    alt={testimonials[current].name} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-accent"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xl font-serif font-bold text-gray-900">{testimonials[current].name}</h4>
                    <p className="text-accent font-bold text-sm uppercase tracking-widest">{testimonials[current].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center space-x-3 mt-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === current ? 'bg-accent w-10' : 'bg-gray-300 w-2'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <a href="#contact" className="inline-flex items-center space-x-2 text-accent font-bold hover:text-accent-dark transition-colors">
            <span>Read All Reviews</span>
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
