import React from "react";
import { Link } from "react-router-dom";
import Image from "../../assets/who-we-are-img.png";
import RevealText from "../../components/anim/RevealText";
import Reveal from "../../components/anim/Reveal";
import Parallax from "../../components/anim/Parallax";
import MagneticButton from "../../components/anim/MagneticButton";

function WhoAreWe() {
  return (
    <>
      <section className="w-full py-32 px-4 bg-[#03228F] text-white ">
        <div className="max-w-[1280px] mx-auto flex flex-row-reverse flex-wrap justify-center xl:justify-between gap-x-[57px]">
          <div className="max-w-[515px] flex flex-col justify-center">
            <RevealText className="font-bold lg:text-3xl text-2xl">
              Who We Are
            </RevealText>
            <Reveal as="p" delay={0.15} className="pt-8 md:w-[85%]">
              At Schull Technologies, we are your trusted partner in digital
              business transformation. We combine human-centered design with a
              customer-first mindset to deliver innovative technology solutions
              that drive operational excellence and lasting impact. Our goal is
              to empower organizations with agile, scalable systems that fuel
              growth and adaptability in a rapidly evolving digital landscape.
            </Reveal>
            <MagneticButton className="w-fit">
              <Link to={"/about"}>
                <button className="text-[#2D47A2] bg-white w-[274px] rounded-md text-sm  my-8 font-semibold  md:mx-0 py-3 ">
                  Learn More
                </button>
              </Link>
            </MagneticButton>
          </div>
          <Parallax speed={1}>
            <img className="md:block xl:ml-20 md:ml-0" src={Image} alt="" />
          </Parallax>
        </div>
      </section>
    </>
  );
}

export default WhoAreWe;
