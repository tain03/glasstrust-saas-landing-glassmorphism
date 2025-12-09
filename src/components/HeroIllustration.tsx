import { motion } from 'framer-motion';
export function HeroIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative w-full aspect-video lg:aspect-[4/3] xl:aspect-[16/9]"
    >
      <div className="absolute inset-0 bg-gradient-mesh opacity-30 dark:opacity-50 blur-2xl"></div>
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
        className="absolute inset-8 bg-white/30 dark:bg-blue-950/20 rounded-4xl shadow-lg backdrop-blur-sm border border-white/20"
      ></motion.div>
      <motion.div
        animate={{ y: [5, -5, 5] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: 'mirror',
          ease: 'easeInOut',
        }}
        className="absolute inset-16 bg-white/40 dark:bg-blue-950/30 rounded-3xl shadow-xl backdrop-blur-md border border-white/30 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
          className="w-4/5 h-4/5 text-primary/80"
        >
          <path
            fill="currentColor"
            d="M48.1,-65.5C62.5,-56.2,74.5,-42.6,79.4,-26.8C84.3,-11,82.1,7.1,75.3,22.5C68.5,37.9,57.1,50.6,43.6,59.5C30.1,68.4,15.1,73.5,-1.3,75.1C-17.6,76.7,-35.2,74.8,-49.3,66.8C-63.4,58.8,-74,44.7,-78.4,29.1C-82.8,13.5,-81.1,-3.6,-74.9,-18.3C-68.7,-33,-58,-45.3,-45.1,-54.9C-32.2,-64.5,-16.1,-71.4,0.8,-72.4C17.7,-73.4,35.4,-68.7,48.1,-65.5Z"
            transform="translate(100 100)"
          />
        </svg>
      </motion.div>
      <motion.div
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 200, damping: 20 }}
        className="absolute top-10 left-10 w-16 h-16 bg-blue-500 rounded-2xl shadow-glow"
      ></motion.div>
      <motion.div
        initial={{ scale: 0, rotate: 45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.4, type: 'spring', stiffness: 200, damping: 20 }}
        className="absolute bottom-10 right-10 w-20 h-20 bg-orange-500 rounded-full shadow-glow"
      ></motion.div>
    </motion.div>
  );
}