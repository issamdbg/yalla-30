import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { moroccanFoods } from '../../data/moroccanFood';

const stats = [
  { value: '12', label: 'UNESCO World Heritage Sites' },
  { value: '4', label: 'Imperial Cities' },
  { value: '350+', label: 'Days of Sunshine Yearly' },
  { value: '1200+', label: 'Years of Rich History' },
];

const cultureCards = [
  {
    id: 'culinary',
    title: 'Culinary Arts',
    description: 'From aromatic tagines to sweet mint tea, Moroccan cuisine is a feast for the senses with flavors perfected over centuries.',
    image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=800&auto=format&fit=crop',
    tags: ['Tagine', 'Couscous', 'Mint Tea'],
  },
  {
    id: 'architecture',
    title: 'Architectural Wonders',
    description: 'Marvel at intricate zellige tilework, majestic riads, and towering minarets that showcase Morocco\'s architectural brilliance.',
    image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=800&auto=format&fit=crop',
    tags: ['Zellige', 'Riads', 'Minarets'],
  },
  {
    id: 'music',
    title: 'Music & Arts',
    description: 'Experience the hypnotic rhythms of Gnawa music, the storytelling of traditional Berber songs, and vibrant Moroccan crafts.',
    image: 'https://images.unsplash.com/photo-1572635148818-ef6fd45eb394?q=80&w=800&auto=format&fit=crop',
    tags: ['Gnawa', 'Berber', 'Crafts'],
  },
];

const experiences = [
  { id: 'sahara', badge: 'Adventure', title: 'Sahara Desert Expedition', description: 'Ride camels over golden dunes, sleep under a blanket of stars in a luxury desert camp, and witness breathtaking sunrises.', image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=800&auto=format&fit=crop', stars: 5 },
  { id: 'atlas', badge: 'Trekking', title: 'Atlas Mountains Adventure', description: 'Hike through Berber villages, enjoy panoramic views, and experience the warm hospitality of mountain communities.', image: 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800&auto=format&fit=crop', stars: 5 },
  { id: 'souk', badge: 'Cultural', title: 'Marrakech Souk Experience', description: 'Navigate the labyrinthine alleys of ancient medinas with a local guide and discover handcrafted treasures.', image: 'https://images.unsplash.com/photo-1571757767119-68b8dbed8c97?q=80&w=800&auto=format&fit=crop', stars: 5 },
  { id: 'hammam', badge: 'Wellness', title: 'Luxury Hammam Ritual', description: 'Indulge in a centuries-old cleansing ritual combining steam, exfoliation, and massage for ultimate relaxation.', image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop', stars: 5 },
  { id: 'cooking', badge: 'Culinary', title: 'Traditional Cooking Class', description: 'Learn to prepare authentic Moroccan dishes from local chefs in a beautiful riad setting.', image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=800&auto=format&fit=crop', stars: 5 },
  { id: 'coast', badge: 'Beach', title: 'Atlantic Coast Retreat', description: "Explore charming coastal towns, enjoy fresh seafood, and experience Morocco's laid-back beach culture.", image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop', stars: 5 },
];

const BADGE_COLORS: Record<string, string> = {
  Adventure: 'bg-[#e63946]',
  Trekking: 'bg-[#2e7d32]',
  Cultural: 'bg-[#7b1fa2]',
  Wellness: 'bg-[#00838f]',
  Culinary: 'bg-[#ff9800]',
  Beach: 'bg-[#0277bd]',
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
} as const satisfies Variants;

export function MoroccoCultureExperiences() {
  const [flipped, setFlipped] = useState<string | null>(null);

  return (
    <div className="bg-[#0f1115] text-white">

      <section className="py-16 bg-gradient-to-r from-[#b8860b]/80 to-[#8b4513]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s) => (
              <motion.div
                key={s.label}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="p-6 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm hover:scale-105 transition-transform"
              >
                <div className="text-5xl font-black mb-2 text-[#f5c518]">{s.value}</div>
                <div className="text-xs uppercase tracking-widest font-semibold text-white/80">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0f1115]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-[10px] text-[#e63946] font-black uppercase tracking-[3px] mb-3">Heritage & Identity</p>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4">A Cultural <span className="text-[#b8860b]">Mosaic</span></h2>
            <p className="text-[#8a8f9e] max-w-2xl mx-auto">Morocco's culture is a vibrant fusion of Arab, Berber, African, and European influences, creating a unique identity that captivates every visitor.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {cultureCards.map((card) => (
              <motion.div
                key={card.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
                className="relative h-80 rounded-2xl overflow-hidden cursor-pointer group"
                onClick={() => setFlipped(flipped === card.id ? null : card.id)}
              >
                <img src={card.image} alt={card.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <AnimatePresence>
                  {flipped !== card.id ? (
                    <motion.div key="front" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute bottom-0 left-0 right-0 p-5">
                      <h3 className="text-xl font-black text-white">{card.title}</h3>
                      <p className="text-[10px] text-[#f5c518] font-bold uppercase tracking-widest mt-1">Tap to explore →</p>
                    </motion.div>
                  ) : (
                    <motion.div key="back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-gradient-to-br from-[#b8860b]/90 to-[#8b4513]/90 flex flex-col justify-center p-6">
                      <h3 className="text-xl font-black text-white mb-3">{card.title}</h3>
                      <p className="text-white/90 text-sm mb-4 leading-relaxed">{card.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {card.tags.map((tag) => (
                          <span key={tag} className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-semibold">{tag}</span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#141720]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <p className="text-[10px] text-[#e63946] font-black uppercase tracking-[3px] mb-3">Unforgettable Journeys</p>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Moroccan <span className="text-[#b8860b]">Experiences</span></h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: (i % 3) * 0.1 } } }}
                className="group relative h-80 rounded-2xl overflow-hidden"
              >
                <img src={exp.image} alt={exp.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className={`absolute top-4 right-4 ${BADGE_COLORS[exp.badge] || 'bg-[#e63946]'} text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full`}>
                  {exp.badge}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-lg font-black text-white mb-2">{exp.title}</h3>
                  <p className="text-white/80 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 mb-2">{exp.description}</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: exp.stars }).map((_, si) => (
                      <span key={si} className="text-[#f5c518] text-sm">★</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Moroccan Foods Horizontal Showcase */}
      <section className="py-24 bg-[#080a0f] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <p className="text-[10px] text-[#e63946] font-black uppercase tracking-[3px] mb-3">Tastes of the Kingdom</p>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4 text-white">Culinary <span className="text-[#b8860b]">Delights</span></h2>
            <p className="text-[#8a8f9e] max-w-2xl mx-auto">Discover the legendary flavors, intricate spices, and ancient recipes that make Moroccan gastronomy world-renowned.</p>
          </motion.div>

          <div className="flex overflow-x-auto gap-6 pb-12 snap-x snap-mandatory hide-scrollbar">
            {moroccanFoods.map((food, i) => (
              <motion.div
                key={food.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={{ hidden: { opacity: 0, x: 50 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: (i % 5) * 0.1 } } }}
                className="min-w-[300px] md:min-w-[350px] bg-[#141720] rounded-[2rem] overflow-hidden snap-center flex-shrink-0 group hover:-translate-y-2 transition-transform duration-300 border border-white/5"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={food.image} alt={food.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141720] via-transparent to-transparent" />
                </div>
                <div className="p-8 pt-4">
                  <h3 className="text-2xl font-black tracking-tight text-[#f5c518] mb-3 font-arabic">{food.name}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{food.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
