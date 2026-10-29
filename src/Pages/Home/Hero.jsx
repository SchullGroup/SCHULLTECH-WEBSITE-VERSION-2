import React from "react";
import HeroImage from "../../assets/hero-new.png";
import AWS from "../../assets/aws1.png";
import Azure from "../../assets/azure1.png";
import GCP from "../../assets/GCP1.png";
import Salesforce from "../../assets/Salesforce1.png";
import Oracle from "../../assets/Oracle1.png";
import HPE from "../../assets/HPE1.png";
import RevealText from "../../components/anim/RevealText";
import Reveal from "../../components/anim/Reveal";

function Hero() {
  return (
    <section className="lg:pb-8 w-full">
      <div
        style={{ backgroundImage: `url(${HeroImage})` }}
        className=" h-[697px] pb-[25px] lg:pb-[113px]  bg-cover bg-no-repeat bg-bottom flex flex-col items-center justify-end relative"
      >
        <div className="w-[330px] md:w-fit relative z-10">
          <RevealText
            as="h1"
            delay={0.5}
            className="text-white text-center max-w-[720px] lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold"
          >
            We are your Digital Transformation Partner
          </RevealText>
          <Reveal delay={0.8} y={30}>
            <p className="text-white text-center max-w-[700px] lg:text-xl pt-3 lg:pt-5 ">
              We combine digital expertise with an in-depth knowledge of
              industry operations to enable meaningful transformation and
              business process modernization.
            </p>
          </Reveal>
        </div>
        <div className="absolute w-full h-full bottom-0 top-0 righ0 left-0 bg-gradient-to-b from-[#FFFFFF00] to-[#132a7095]"></div>
      </div>
      <div className="lg:pb-[90px] lg:pt-16 hidden lg:block">
        <p className="text-center lg:text-[38px] text-[24px] text-[#373737] font-semibold mb-[20px]">
          Industry Partners
        </p>

        <Reveal
          stagger={0.08}
          y={30}
          className="max-w-[1000px] flex mx-auto gap-[32px] justify-between"
        >
          <div className="h-[85px] self-center">
            <img className="w-full h-full object-contain" src={AWS} alt="" />
          </div>
          <div className="h-[85px] self-center">
            <img className="w-full h-full object-contain" src={Azure} alt="" />
          </div>
          <div className="h-[85px] self-center">
            <img className="w-full h-full object-contain" src={GCP} alt="" />
          </div>
          <div className="h-[85px] self-center">
            <img
              className="w-full h-full object-contain"
              src={Salesforce}
              alt=""
            />
          </div>
          <div className="h-[85px] self-center">
            <img className="w-full h-full object-contain" src={Oracle} alt="" />
          </div>
          <div className="h-[85px] self-center">
            <img className="w-full h-full object-contain" src={HPE} alt="" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Hero;
