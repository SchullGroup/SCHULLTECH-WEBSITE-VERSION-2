// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const ease = [0.76, 0, 0.24, 1];

const pageVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.35, ease } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

// Accent panel that covers the screen as the old page leaves...
const coverVariants = {
  initial: { scaleY: 0 },
  animate: { scaleY: 0 },
  exit: { scaleY: 1, transition: { duration: 0.6, ease } },
};

// ...and uncovers it as the new page arrives
const revealVariants = {
  initial: { scaleY: 1 },
  animate: { scaleY: 0, transition: { duration: 0.7, ease } },
  exit: { scaleY: 0 },
};

const panelClass =
  "fixed inset-0 z-[1000] bg-accent pointer-events-none";

export default function PageWrapper({ children }) {
  return (
    <>
      <motion.div
        className={`${panelClass} origin-bottom`}
        variants={coverVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      />
      <motion.div
        className={`${panelClass} origin-top`}
        variants={revealVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      />
      <motion.div
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {children}
      </motion.div>
    </>
  );
}
