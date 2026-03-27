import { motion, type Variants } from 'framer-motion';
import { HeroSection } from '../components/ui/HeroSection';
import { StatsBar } from '../components/ui/StatsBar';
import { FeaturedCities } from '../components/ui/FeaturedCities';

import { TouristInsightsChart } from '../components/ui/TouristInsightsChart';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function HomePage() {
  return (
    <div className="bg-bg-light dark:bg-gray-950 min-h-screen transition-colors">
      <HeroSection />

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}>
        <StatsBar />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}>
        <FeaturedCities />
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeInUp}>
        <TouristInsightsChart />
      </motion.div>

    </div>
  );
}
