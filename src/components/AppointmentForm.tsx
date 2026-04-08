import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, User, Phone, CheckCircle, Clock } from 'lucide-react';

export default function AppointmentForm() {
  const [formData, setFormData] = useState({ name: '', phone: '', date: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello, I would like to book an appointment.\n\nName: ${formData.name}\nPhone: ${formData.phone}\nPreferred Date: ${formData.date}`;
    const whatsappLink = `https://wa.me/919621600000?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, '_blank');
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', phone: '', date: '' });
    }, 3000);
  };

  return (
    <section id="book" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Urgency CTA */}
        <div className="bg-accent rounded-[2rem] p-12 text-center mb-20 shadow-2xl shadow-accent/20">
          <Clock className="w-12 h-12 text-white mx-auto mb-6" />
          <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
            Limited Slots Available Daily
          </h3>
          <p className="text-teal-50 mb-8 text-lg max-w-2xl mx-auto">
            Book your appointment now to secure your preferred time slot and experience premium care.
          </p>
          <a
            href="#booking-form"
            className="inline-block bg-white text-accent px-10 py-4 rounded-xl hover:bg-gray-100 transition-colors duration-200 shadow-lg font-bold text-lg"
          >
            Book Your Slot Now
          </a>
        </div>

        <div id="booking-form" className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold text-gray-900 mb-4">
              Book Your <span className="text-accent italic">Appointment</span>
            </h2>
            <p className="text-lg text-gray-600">
              Fill in your details and we'll get back to you shortly via WhatsApp.
            </p>
          </div>

          {isSubmitted ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-teal-50 border-2 border-teal-200 rounded-3xl p-12 text-center shadow-xl"
            >
              <CheckCircle className="w-20 h-20 text-accent mx-auto mb-6" />
              <h3 className="text-3xl font-serif font-bold text-gray-900 mb-3">
                Request Sent!
              </h3>
              <p className="text-gray-600 text-lg">
                We've opened WhatsApp for you. Please send the message to confirm.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-[2.5rem] shadow-2xl p-8 sm:p-12 border border-gray-100"
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name *</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Phone Number *</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      pattern="[0-9]{10}"
                      placeholder="10-digit mobile number"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Preferred Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-accent focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-accent text-white py-5 rounded-2xl font-bold text-xl shadow-xl shadow-accent/20 hover:bg-accent-dark transition-all flex items-center justify-center space-x-3"
                >
                  <Calendar size={24} />
                  <span>Request Appointment</span>
                </motion.button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
