import React from "react";
import { Link } from "react-router-dom";
import HelpBG from "../../assets/HelpBg.png";
import ContactUs from "../../components/ContactMobile";
import RevealText from "../../components/anim/RevealText";
import MagneticButton from "../../components/anim/MagneticButton";

function NeedHelp() {
  return (
    <>
      <section
        className="hidden md:block w-full px-4"
        style={{
          backgroundImage: `url(${HelpBG})`,
          // Keep the decorative dots in the right margin, clear of the centred text
          backgroundRepeat: "no-repeat",
          backgroundPosition: "200px center",
          backgroundColor: "#fff",
          // height: '320px',
          width: "100%",
        }}
      >
        <div className="max-w-[800px] mx-auto">
          <div className="flex flex-col justify-center  mx-auto items-center text-center py-16">
            <RevealText className="font-bold lg:text-3xl text-2xl text-[#03228F] pt-8">
              Need Help? Contact Us
            </RevealText>
            <p className="pt-8 md:w-[70%] text-[#01071DB2]">
              Interested in using a digital transformation strategy to improve
              your organization for maximum efficiency? Collaborate with us now.
            </p>

            <MagneticButton>
              <Link to={"/contact"}>
                <button className="text-white bg-[#03228F] w-[140px] rounded-md text-sm  my-8  md:mx-0 py-3 ">
                  Contact Us
                </button>
              </Link>
            </MagneticButton>
          </div>
        </div>
      </section>
      <ContactUs />
    </>
  );
}

export default NeedHelp;
