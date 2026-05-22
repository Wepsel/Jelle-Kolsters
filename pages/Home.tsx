import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Home: React.FC = () => {
  return (
    <div className="bg-surface overflow-hidden">
      {/* Hero Section - Immersive, Minimalist */}
      <section className="relative h-screen min-h-[700px] flex items-end">
        {/* Absolute Background Image */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2600&auto=format&fit=crop" 
            alt="Luxe Minimalistische Badkamer" 
            className="w-full h-full object-cover"
          />
          {/* Subtle gradient so text is readable but not overly shadowed */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
        </div>

        <div className="container relative z-20 pb-24 px-6 md:px-12 max-w-[1600px] mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl lg:text-[6rem] font-display text-white leading-[1.05] mb-6">
              Vakmanschap <br />
              <span className="italic text-white/90">in steen en water.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 max-w-xl font-light leading-relaxed mb-10">
              Jelle Kolsters creëert badkamers die aanvoelen als een persoonlijk toevluchtsoord. Precisie, tijdloze materialen en een oog voor perfect detail.
            </p>
            
            <Link to="/projecten" className="group inline-flex items-center gap-4 text-white text-sm font-semibold tracking-widest uppercase pb-2 border-b border-white/30 hover:border-white transition-all">
              Ontdek ons werk <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Statement / Philosophy Section */}
      <section className="py-32 bg-surface">
        <div className="container px-6 md:px-12 max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase mb-8 block">Onze Filosofie</span>
              <h2 className="text-4xl md:text-5xl font-display text-primary leading-tight mb-8">
                Geen standaardoplossingen. Alleen <span className="italic">maatwerk</span>.
              </h2>
              <p className="text-secondary text-lg font-light leading-relaxed mb-8">
                Een badkamer renoveren is meer dan het plaatsen van nieuw sanitair. Het gaat om het naadloos samenbrengen van ruimte, licht en materiaal. Wij begeleiden het volledige proces, van het eerste ontwerp tot de allerlaatste, perfect rechte kitrand.
              </p>
              <Link to="/diensten" className="inline-block border border-primary/20 hover:border-primary text-primary px-8 py-3 text-sm tracking-widest transition-all">
                Onze Werkwijze
              </Link>
            </motion.div>
            
            <div className="lg:col-span-6 lg:col-start-7 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="aspect-[4/5] md:aspect-[3/4] overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1200&q=80" 
                  alt="Detail van marmer en kranen" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Subtle floating overlay image for depth */}
              <motion.div 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="absolute -bottom-12 -left-12 w-2/3 aspect-square hidden md:block border-8 border-surface bg-gray-100 overflow-hidden"
              >
                <img 
                  src="https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=800&q=80" 
                  alt="Tegelwerk detail visgraat" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Minimalist Grid */}
      <section className="py-32 bg-primary text-white">
        <div className="container px-6 md:px-12 max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="text-4xl md:text-5xl font-display leading-tight max-w-2xl">
              Specialisten in de randzaken die het <i>verschil</i> maken.
            </h2>
            <Link to="/contact" className="group inline-flex items-center gap-4 text-white hover:text-accent font-semibold tracking-widest uppercase text-sm transition-colors">
              Bespreek uw project <ArrowRight size={18} className="transform group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border-t border-white/20 pt-8"
            >
              <span className="text-accent text-sm font-bold tracking-widest mb-6 block">01</span>
              <h3 className="text-2xl font-display mb-4">Grootformaat Tegels</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Hoe groter de tegel, hoe strakker het resultaat, maar des te complexer de plaatsing. Wij excelleren in het verwerken van XXL formaten voor een naadloos effect.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="border-t border-white/20 pt-8"
            >
              <span className="text-accent text-sm font-bold tracking-widest mb-6 block">02</span>
              <h3 className="text-2xl font-display mb-4">Renovatie A tot Z</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Eén aanspreekpunt voor het hele project. Van het slopen en afvoeren tot the installeren van leidingwerk, elektra en luxe sanitair.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="border-t border-white/20 pt-8"
            >
              <span className="text-accent text-sm font-bold tracking-widest mb-6 block">03</span>
              <h3 className="text-2xl font-display mb-4">Hoogwaardig Sanitair</h3>
              <p className="text-white/60 font-light leading-relaxed">
                Wij installeren premium merken met ongekende precisie. Onzichtbare inbouwkranen, strakke nissen en perfect weggewerkte drains.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visual Break / Large Image Banner */}
      <section className="h-[60vh] md:h-[80vh] w-full relative overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=80"
          alt="Luxe vrijstaand bad in een naadloos afgewerkte ruimte"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/20">
           <h2 className="text-white text-3xl md:text-5xl lg:text-7xl font-display text-center leading-tight relative z-10">
             Oog voor detail is <br/><span className="italic">geen toeval.</span>
           </h2>
        </div>
      </section>
    </div>
  );
};