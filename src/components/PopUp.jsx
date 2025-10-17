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
            className="bg-white relative rounded-lg max-w-[95%] h-[85%] w-full shadow-lg overflow-hidden"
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
            <div
              style={{
                background: `url(${deco})`,
                backgroundSize: "contain",
                backgroundPosition: "right",
              }}
              className="flex lg:flex-row flex-col-reverse items-center h-full"
            >
              {/* Left section */}
              <div className="lg:w-[35%] relative grid place-items-center text-white lg:p-[30px] p-[20px] bg-gradient-to-r to-[#132B70] from-[#096DD9] via-[#096DD9] h-full">
                <div className="grid grid-cols-1 gap-5 justify-between">
                  <div className="lg:w-[70%] font-medium text-white">
                    <p className="lg:text-[30px] text-[25px] font-bold font-bricolage">
                      Empowering Young Nigerians to lead the digital future.
                    </p>
                  </div>
                  <div>
                    <p className="uppercase lg:text-[20px] text-lg font-medium font-dm">
                      Courses:
                    </p>
                    <ul className="list-disc font-normal lg:w-[380px] text-sm lg:text-base lg:translate-x-9 translate-x-5 font-inter">
                      <li>Cloud Engineering</li>
                      <li>Data Analysis</li>
                      <li>Product Management</li>
                    </ul>
                  </div>
                  <div>
                    <p className="uppercase lg:text-[20px] text-lg font-medium font-dm">
                      Registration Closes:
                    </p>
                    <p className="font-inter text-sm lg:text-base">
                      Friday, October 31st, 2025
                    </p>
                  </div>
                  <p className="">
                    <span className="text-red-600 text-sm lg:text-base">*</span>{" "}
                    Job placement opportunities available
                  </p>
                  <p className="">
                    <span className="text-red-600 text-sm lg:text-base">*</span>{" "}
                    Virtual Training
                  </p>
                </div>
              </div>

              {/* Right section */}
              <div className="flex-1 relative w-full">
                <div className="lg:w-[66%] relative w-full lg:h-[800px] p-[30px] bg-[#E31F27] lg:-translate-x-10 lg:-rotate-3 lg:translate-y-[200px]">
                  <div className="bg-white px-3 py-3 font-extrabold w-fit rounded-lg font-bricolage mb-2">
                    <p>ST@40</p>
                  </div>
                  <p className="font-medium lg:w-[70%] lg:text-[28px] text-xl text-white font-bricolage">
                    Seyi Tinubu To Train 10,000 Youth in Skills for Digital
                    Innovation.
                  </p>
                  <a
                    href="https://forms.gle/wXzXTeK6NAm4FmdF6"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="px-6 py-3 -rotate-1 bg-[#212B36] rounded-lg text-white font-medium flex items-center gap-2 mt-2">
                      Apply Now <FaArrowRight size={20} />
                    </button>
                  </a>

                  <div className="lg:w-[264px] w-[164px] mt-1 rotate-3">
                    <img className="w-full" src={powered} alt="Powered by" />
                  </div>
                  <img
                    className="absolute bottom-0 right-0 w-[200px] object-contain"
                    src={Seyi}
                    alt="Seyi Tinubu"
                  />
                </div>

                <div className="hidden lg:block w-[400px] h-[500px] absolute bottom-0 right-10 -rotate-3 bg-white">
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
