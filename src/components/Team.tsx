import { motion } from 'motion/react';
import { Linkedin, Mail } from 'lucide-react';

const team = [
  {
    name: 'Dr. Ananya Singh',
    role: 'Lead Dermatologist',
    specialty: 'Aesthetic Medicine',
    image: 'https://picsum.photos/seed/doc1/400/500',
  },
  {
    name: 'Dr. Vikram Rathore',
    role: 'Senior Implantologist',
    specialty: 'Oral & Maxillofacial Surgery',
    image: 'https://picsum.photos/seed/doc2/400/500',
  },
  {
    name: 'Dr. Mehak Gupta',
    role: 'Cosmetic Dentist',
    specialty: 'Smile Design & Veneers',
    image: 'https://picsum.photos/seed/doc3/400/500',
  },
  {
    name: 'Dr. Rohan Malhotra',
    role: 'Trichologist',
    specialty: 'Hair Restoration Expert',
    image: 'https://picsum.photos/seed/doc4/400/500',
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4"
          >
            Meet Our <span className="text-highlight italic">Experts</span>
          </motion.h2>
          <p className="text-gray-600">A team of highly qualified specialists dedicated to your care.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-[2rem] mb-6 aspect-[4/5] shadow-lg">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <div className="flex space-x-4">
                    <a href="#" className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-highlight transition-all">
                      <Linkedin size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-highlight transition-all">
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
              </div>
              <h4 className="text-xl font-serif font-bold text-gray-900 mb-1">{member.name}</h4>
              <p className="text-highlight font-bold text-xs uppercase tracking-widest mb-2">{member.role}</p>
              <p className="text-sm text-gray-500">{member.specialty}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
