/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Transformations from './components/Transformations';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import WhyUs from './components/WhyUs';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import AppointmentForm from './components/AppointmentForm';
import Footer from './components/Footer';
import { WhatsAppButton, MobileCTA } from './components/FloatingCTA';

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Transformations />
        <WhyUs />
        <Team />
        <Testimonials />
        <Gallery />
        <AppointmentForm />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <MobileCTA />
    </div>
  );
}
