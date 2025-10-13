import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import deco from "../assets/deco.png";
import { FaArrowRight } from "react-icons/fa";
import powered from "../assets/powered.png";
import Seyi from "../assets/Seyi.png";
import { AiOutlineClose } from "react-icons/ai";

export default function PopUp() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show popup after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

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
            className="bg-white relative rounded-lg max-w-[95%] h-[90%] w-full shadow-lg overflow-hidden"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {/* Close Button */}
            <button
              className="absolute top-5 z-[999] right-5 text-red-500"
              onClick={() => setIsVisible(false)}
            >
              <AiOutlineClose size={40} />
            </button>

            {/* Modal Content */}
            <div
              style={{
                background: `url(${deco})`,
                backgroundSize: "contain",
                backgroundPosition: "right",
              }}
              className="flex items-center h-full"
            >
              {/* Left section */}
              <div className="w-[35%] grid place-items-center text-white p-[50px] bg-[#132B70] h-full">
                <div>
                  <div className="bg-red-600 w-fit px-5 text-white">
                    <p className="text-[64px] font-medium">Free</p>
                  </div>
                  <p className="font-medium text-[100px]">10,000</p>
                  <p className="uppercase text-[20px] w-[334px]">
                    in-demand digital skills initiative
                  </p>
                  <ul className="list-disc text-[20px] w-[380px] translate-x-9">
                    <li>Cloud Engineering</li>
                    <li>Data Analysis</li>
                    <li>Product Management</li>
                  </ul>
                  <p className="mt-10">
                    <span className="text-red-600">*</span> Job placement
                    opportunities available{" "}
                  </p>
                </div>
              </div>

              {/* Right section */}
              <div className="flex-1 relative">
                <div className="w-[70%] h-[875px] p-[30px] bg-[#E31F27] -translate-x-10 -rotate-3 translate-y-[200px]">
                  <p className="text-[100px] text-white leading-tight">
                    Seyi Tinubu @ 40
                  </p>
                  <a
                    href="https://forms.gle/wXzXTeK6NAm4FmdF6"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="px-6 py-3 bg-[#212B36] rounded-lg text-white font-medium flex items-center gap-2 mt-10">
                      Apply Now <FaArrowRight size={20} />
                    </button>
                  </a>

                  <div className="w-[264px] mt-10">
                    <img className="w-full" src={powered} alt="Powered by" />
                  </div>
                </div>

                <div className="w-[400px] absolute bottom-0 right-0 -rotate-3 bg-white h-[550px]">
                  <img
                    className="w-full h-full object-contain"
                    src={Seyi}
                    alt="Seyi Tinubu"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
