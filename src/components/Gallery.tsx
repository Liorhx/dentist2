import { motion } from 'motion/react';

const images = [
  { src: 'https://picsum.photos/seed/g1/600/800', size: 'row-span-2' },
  { src: 'https://picsum.photos/seed/g2/600/400', size: 'row-span-1' },
  { src: 'https://picsum.photos/seed/g3/600/400', size: 'row-span-1' },
  { src: 'https://picsum.photos/seed/g4/600/800', size: 'row-span-2' },
  { src: 'https://picsum.photos/seed/g5/600/400', size: 'row-span-1' },
  { src: 'https://picsum.photos/seed/g6/600/400', size: 'row-span-1' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4"
          >
            A Glimpse of <span className="text-highlight italic">Excellence</span>
          </motion.h2>
          <p className="text-gray-600">Step inside our world of beauty and wellness.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 0.98 }}
              className={`relative overflow-hidden rounded-3xl cursor-pointer group ${img.size}`}
            >
              <img 
                src={img.src} 
                alt={`Gallery ${i}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-highlight/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-highlight transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
