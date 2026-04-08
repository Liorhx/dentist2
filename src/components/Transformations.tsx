import { motion } from 'motion/react';

const results = [
  {
    title: 'Full Smile Makeover',
    image: 'https://picsum.photos/seed/smile1/800/600',
  },
  {
    title: 'Advanced Skin Rejuvenation',
    image: 'https://picsum.photos/seed/skin1/800/600',
  },
  {
    title: 'Hair Restoration Results',
    image: 'https://picsum.photos/seed/hair1/800/600',
  },
  {
    title: 'Dental Implant Transformation',
    image: 'https://picsum.photos/seed/dental1/800/600',
  },
];

export default function Transformations() {
  return (
    <section id="transformations" className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4"
          >
            Real Results, Real <span className="text-accent italic">Smiles</span>
          </motion.h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See the life-changing transformations we've achieved for our patients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {results.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-80 sm:h-96 object-cover transform group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end">
                <div className="p-8 md:p-12">
                  <h3 className="text-white text-2xl md:text-3xl font-serif font-bold">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
