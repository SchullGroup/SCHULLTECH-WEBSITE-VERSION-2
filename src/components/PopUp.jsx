import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import banner from "../assets/newbanner.jpeg";
import { AiOutlineClose } from "react-icons/ai";
import { MdArrowRightAlt } from "react-icons/md";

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
            className="bg-white relative rounded-lg max-w-fit p-10 h-fit w-full shadow-lg overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {/* Close Button */}
            <button
              className="absolute top-5 z-[999] right-5 text-red-500 lg:text-[40px] text-[20px]"
              onClick={() => setIsVisible(false)}
            >
              <AiOutlineClose />
            </button>

            {/* Modal Content */}
            <div className="lg:w-[300px] w-[250px] h-[440px] mx-auto">
              <img
                className="w-full h-full object-contain"
                src={banner}
                alt=""
              />
            </div>
            <div className="flex items-center justify-center gap-2">
              <p>Register here</p> <MdArrowRightAlt />{" "}
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfuh-HUzvY3q6OMIAof5X40YFw74M1KPOZCpHqngtqXLQg0xQ/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
              >
                Click Here
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
