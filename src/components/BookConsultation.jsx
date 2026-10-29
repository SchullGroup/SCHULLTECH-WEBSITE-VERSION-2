import React from "react";
import BookImage from "../assets/BookImg.png";
import { Link } from "react-router-dom";
import RevealText from "./anim/RevealText";
import RevealImage from "./anim/RevealImage";
import MagneticButton from "./anim/MagneticButton";

function BookConsultation() {
  return (
    <>
      <section className="">
        <div className="bg-[#172451] w-full grid md:grid-cols-2 overflow-hidden lg:h-[600px]">
          {/* Text column lines up with the 1280px content width used across the site */}
          <div className="flex md:justify-end">
            <div className="w-full md:max-w-[640px] flex flex-col justify-center text-white px-4 md:px-8 xl:pl-4 py-12 md:py-20">
              <RevealText className="font-bold lg:text-3xl text-2xl">
                Book a Consultation
              </RevealText>
              <RevealText
                as="p"
                delay={0.15}
                className="pt-4 md:w-[90%] text-white/85"
              >
                You will receive an email with appointment details after
                completing your booking, and you may be asked to complete a
                brief questionnaire. Schedule an appointment with one of our
                knowledgeable professionals for accurate, friendly, and candid
                technology solutions.
              </RevealText>
              <MagneticButton className="w-fit">
                <Link to={"/contact"}>
                  <button className="text-[#172451] bg-white w-[140px] font-semibold rounded-md text-sm mt-8 py-3 ">
                    Book Now
                  </button>
                </Link>
              </MagneticButton>
            </div>
          </div>

          <div className="relative min-h-[260px] sm:min-h-[340px]">
            <RevealImage
              src={BookImage}
              alt="Schulltech consultant on a call"
              className="absolute inset-0"
              imgClassName="w-full h-full object-cover object-[75%_25%]"
            />
            {/* Fade the photo into the navy panel so its light edges don't read as bars */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-b md:bg-gradient-to-r from-[#172451] via-[#172451]/30 to-transparent md:via-[#172451]/20" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none bg-gradient-to-t from-[#172451]/70 to-transparent" />
          </div>
        </div>
      </section>
    </>
  );
}

export default BookConsultation;
