import React from 'react';
import HeroImage from '../../assets/hero-bg.png';
import AWS from '../../assets/AWS.png';
import Azure from '../../assets/Azure.png';
import GCP from '../../assets/GCP.png';
import Salesforce from '../../assets/Salesforce.png';
import Oracle from '../../assets/Oracle.png';
import HPE from '../../assets/HPE.png';

function Hero() {
  return (
    <section className="pb-8 w-full">
      <div  style={{backgroundImage: `url(${HeroImage})`}} className="h-[697px] pb-[25px] lg:pb-[113px]  bg-cover bg-x-center flex flex-col items-center justify-end">
        <div className="w-[330px] md:w-fit">
          <h1 className="text-white text-center max-w-[720px] lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold">
            We are your Digital Transformation Partner
          </h1>
          <p className="text-white text-center max-w-[683px] lg:text-xl pt-3 lg:pt-5 ">
            We combine digital expertise with a deep understanding of how
            industries operate to enable meaningful transformation and business
            process modernization.
          </p>
        </div>
      </div>

      <div className="hidden max-w-[1000px]  mx-auto lg:flex justify-between pt-16">
        <img className="w-[115px] h-[66px] self-center" src={AWS} alt="" />
        <img className="w-[65px] h-[20px] self-center" src={Azure} alt="" />
        <img className="w-[142px] h-[85px] self-center" src={GCP} alt="" />
        <img
          className="w-[121px] h-[85px] self-center"
          src={Salesforce}
          alt=""
        />
        <img className="w-[109px] h-[39px] self-center" src={Oracle} alt="" />
        <img className="w-[95px] h-[47px] self-center" src={HPE} alt="" />
      </div>
    </section>
  );
}

export default Hero;
