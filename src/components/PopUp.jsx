import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import closed from "../assets/closed.png";
import { AiOutlineClose } from "react-icons/ai";

export default function PopUp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show popup after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="bg-white relative rounded-lg max-w-fit px-10 h-fit w-full shadow-lg overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {/* Close Button */}
            <button
              className="absolute top-5 z-[999] right-5 lg:text-red-500 text-white lg:text-[40px] text-[20px]"
              onClick={() => setIsVisible(false)}
            >
              <AiOutlineClose />
            </button>

            {/* Modal Content */}
            <div className="w-[300px] h-[440px] mx-auto">
              <img
                className="w-full h-full object-contain"
                src={closed}
                alt=""
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
