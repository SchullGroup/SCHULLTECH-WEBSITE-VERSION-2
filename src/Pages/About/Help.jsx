import React from "react";
import { Link } from "react-router-dom";
import Group17 from "../../assets/Group17.png";
import Group26 from "../../assets/Group26.png";
import Group22 from "../../assets/Group22.png";
import ContactUs from "../../components/ContactMobile";
import RevealText from "../../components/anim/RevealText";
import Reveal from "../../components/anim/Reveal";
import MagneticButton from "../../components/anim/MagneticButton";

function Help() {
  return (
    <>
      <section className="hidden md:block">
        <div className="w-full p-4 md:p-0 mx-auto flex justify-center items-center my-16">
          <Reveal className="bg-white rounded-xl shadow-xl border border-white py-16 md:py-32 w-[559px] ">
            <div className="pl-8 md:pl-6 lg:pl-16">
              <h3 className="text-[#2D47A2] text-lg lg:text-2xl font-semibold md:pt-8">
                HOW CAN WE HELP YOU OUT?
              </h3>
              <p className="text-[#01071D] opacity-70 font-semibold text-sm md:text-[15px] pt-2 ">
                Reach out to us in any of our nearest offices.
              </p>
              <div className="">
                <div className="flex flex-row items-center text-sm md:text-[15px] pt-8">
                  <img src={Group17} alt="logo" />
                  <div className="pl-2 opacity-70">
                    <p>Email Address</p>
                    <p className="font-semibold">
                      <a href="mailto:admin@schulltech.com">
                        admin@schulltech.com
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex flex-row items-center text-sm md:text-[15px] pt-8">
                  <img src={Group26} alt="logo" />
                  <div className="pl-2 opacity-70">
                    <p>Phone Number</p>
                    <p className="font-semibold">
                      <a href="tel:+23490135009192">+23490135009192</a>
                    </p>
                  </div>
                </div>
                <div className="flex flex-row items-center text-sm md:text-[15px] pt-8">
                  <img src={Group22} alt="logo" />
                  <div className="pl-2 opacity-70">
                    <p>USA Address</p>
                    <p className="font-semibold w-[70%]">
                      1738, Elton Road, Suite 130, Silver Spring MD 20903, USA
                    </p>
                  </div>
                </div>
                <div className="flex flex-row items-center text-sm md:text-[15px] pt-8">
                  <img src={Group22} alt="logo" />
                  <div className="pl-2 opacity-70">
                    <p>Nigeria Address</p>
                    <p className="font-semibold w-[70%]">
                      6th Floor, Mulliner Towers - 39 Alfred Rewane Road, Ikoyi,
                      Lagos.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <div
            style={{
              background: "rgba(205, 211, 233, 0.2)",
              //   width: 'auto',
              height: "403px",
            }}
            className="flex flex-col justify-center items-center"
          >
            <div className="mx-auto">
              <div className="flex flex-col justify-center  mx-auto items-center text-center py-16">
                <RevealText className="font-bold lg:text-3xl text-2xl text-[#03228F] pt-8">
                  Need Help? Contact Us
                </RevealText>
                <p className="pt-8 md:w-[70%] text-[#01071DB2]">
                  Interested in using a digital transformation strategy to
                  improve your organization for maximum efficiency? Collaborate
                  with us now.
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
          </div>
        </div>
      </section>

      <ContactUs />
    </>
  );
}

export default Help;
