import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export const Services: React.FC = () => {
  const processSteps = [
    { num: "01", title: "Inventarisatie", desc: "Opname op locatie. We bespreken uw exacte wensen, materiaalvoorkeuren en de technische haalbaarheid." },
    { num: "02", title: "Voorstel", desc: "U ontvangt een gedetailleerd ontwerp en een transparante offerte. Geen verrassingen achteraf." },
    { num: "03", title: "Sloopwerk", desc: "Bestaande leidingen en tegels worden zorgvuldig en efficiënt verwijderd, met minimaal ongemak." },
    { num: "04", title: "Constructie", desc: "Het aanleggen van nieuw, hoogwaardig leidingwerk, elektra, vloerverwarming en stucwerk." },
    { num: "05", title: "Afwerking", desc: "Onze specialiteit: het perfect zetten van de tegels, naadloze afvoeren en het monteren van het sanitair." },
    { num: "06", title: "Oplevering", desc: "Uitgebreide kwaliteitscontrole en persoonlijke overdracht. Uw badkamer is klaar voor gebruik." },
  ];

  return (
    <div className="bg-surface pt-32">
      {/* Header */}
      <div className="container px-6 md:px-12 max-w-[1600px] mx-auto pb-20 border-b border-primary/10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <span className="text-accent text-xs font-bold tracking-[0.3em] uppercase mb-6 block">
            Expertise & Diensten
          </span>
          <h1 className="text-5xl md:text-7xl font-display text-primary leading-tight mb-8">
            Waar functionaliteit <br/><span className="italic">kunst</span> wordt.
          </h1>
          <p className="text-secondary text-lg max-w-2xl font-light leading-relaxed">
            Van complexe grootformaat tegelwerken tot een complete turn-key badkamerrenovatie. Wij beheersen de fijne kneepjes van het vak.
          </p>
        </motion.div>
      </div>

      {/* Main Content Areas */}
      <div className="container px-6 md:px-12 max-w-[1600px] mx-auto py-24">
        
        {/* Service Block 1 */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-32 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2"
          >
             <img src="https://images.unsplash.com/photo-1588854337421-29a8521f37e6?auto=format&fit=crop&w=1200&q=80" alt="Exclusief Tegelwerk" className="w-full aspect-[4/5] object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 flex flex-col justify-center"
          >
            <h2 className="text-4xl font-display text-primary mb-8">Exclusief Tegelwerk</h2>
            <p className="text-secondary mb-8 leading-relaxed text-lg font-light">
              Het tegelwerk bepaalt de uiteindelijke ziel van uw badkamer. Wij zijn gespecialiseerd in het foutloos verwerken van grootformaat keramische platen en delicaat natuursteen. Inclusief complexe naadverdeling en verstekhoeken.
            </p>
            <ul className="space-y-4">
              {['Keramisch & Natuursteen', 'Grootformaat (XXL) Tegels', 'Visgraat & Hongaarse Punt', 'Epoxy voegwerk voor optimale hygiëne'].map((item, idx) => (
                 <li key={idx} className="flex items-center gap-4 text-sm tracking-wide text-primary border-b border-primary/10 pb-4">
                   <span className="text-accent text-[10px] tracking-widest">0{idx + 1}</span> {item}
                 </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Service Block 2 */}
        <div className="flex flex-col lg:flex-row-reverse gap-16 lg:gap-24 mb-32 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2"
          >
             <img src="https://images.unsplash.com/photo-1631679706909-1844bbd0d22d?auto=format&fit=crop&w=1200&q=80" alt="Luxe Sanitair Vrijstaand Bad" className="w-full aspect-[4/5] object-cover" />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-1/2 flex flex-col justify-center"
          >
            <h2 className="text-4xl font-display text-primary mb-8">Installatie & Sanitair</h2>
            <p className="text-secondary mb-8 leading-relaxed text-lg font-light">
              Techniek vormt het fundament. Wat achter de muur zit is net zo cruciaal als wat het blote oog ziet. Wij garanderen een feilloze installatie van alle leidingen en high-end sanitair.
            </p>
            <ul className="space-y-4">
              {['Water- & Gasleidingen veilig aangesloten', 'Elektrische & Watergedragen Vloerverwarming', 'Naadloze Inbouwkranen', 'Montage van Luxe Badkamermeubels'].map((item, idx) => (
                 <li key={idx} className="flex items-center gap-4 text-sm tracking-wide text-primary border-b border-primary/10 pb-4">
                   <span className="text-accent text-[10px] tracking-widest">0{idx + 1}</span> {item}
                 </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Process Section */}
      <div className="bg-primary text-white py-32">
        <div className="container px-6 md:px-12 max-w-[1600px] mx-auto">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="text-center mb-24"
           >
            <h2 className="text-4xl lg:text-5xl font-display leading-tight mb-6">Het proces van <span className="italic">creatie</span>.</h2>
            <p className="text-white/60 font-light max-w-2xl mx-auto text-lg">Wij geloven in een heldere planning en constante communicatie. Uw project, van A tot Z volledig ontzorgd.</p>
           </motion.div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">
              {processSteps.map((step, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  key={idx} 
                  className="group relative"
                >
                  <span className="text-white/10 font-display text-7xl absolute -top-10 -left-4 font-bold select-none transition-colors duration-500 group-hover:text-accent/20">
                    {step.num}
                  </span>
                  <div className="relative z-10 border-t border-white/20 pt-6">
                    <h3 className="text-xl font-display tracking-wide mb-4">{step.title}</h3>
                    <p className="text-white/60 font-light leading-relaxed text-sm">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
           </div>
           
           <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1, delay: 0.5 }}
             className="mt-24 text-center"
           >
              <Link to="/contact" className="inline-block border border-white/30 text-white hover:bg-white hover:text-primary px-10 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300">
                Start uw project
              </Link>
           </motion.div>
        </div>
      </div>
    </div>
  );
};