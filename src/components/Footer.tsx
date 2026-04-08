import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary/20 pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex flex-col mb-6">
              <span className="text-3xl font-serif font-bold tracking-tight text-gray-900">
                CLINICA
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-accent font-bold -mt-1">
                Skin • Hair • Dental
              </span>
            </a>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Premium aesthetic and dental care in the heart of Lucknow. Your journey to natural beauty starts here.
            </p>
            <div className="flex items-center space-x-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 hover:bg-accent hover:text-white transition-all shadow-sm"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-gray-900 mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Services', 'About Us', 'Testimonials', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} className="text-gray-500 hover:text-accent transition-colors font-medium">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif font-bold text-gray-900 mb-6 text-lg">Our Services</h4>
            <ul className="space-y-4">
              {['Skin Care', 'Hair Restoration', 'Cosmetic Dentistry', 'Laser Treatments', 'Anti-Aging', 'Body Contouring'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-gray-500 hover:text-accent transition-colors font-medium">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-serif font-bold text-gray-900 mb-6 text-lg">Newsletter</h4>
            <p className="text-gray-500 mb-6 text-sm">Subscribe to get the latest beauty tips and offers.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent transition-all shadow-sm"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-accent text-white px-6 rounded-xl text-sm font-bold hover:bg-accent-dark transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Clinica Lucknow. All rights reserved.
          </p>
          <div className="flex items-center space-x-8 text-sm text-gray-400">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
