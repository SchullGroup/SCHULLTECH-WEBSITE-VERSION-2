import React from 'react';
import HeroImage from '../../assets/HeroImage.png';
import AWS from '../../assets/AWS.png';
import Azure from '../../assets/Azure.png';
import GCP from '../../assets/GCP.png';
import Salesforce from '../../assets/Salesforce.png';
import Oracle from '../../assets/Oracle.png';
import HPE from '../../assets/HPE.png';

function Hero() {
  return (
    <section className="py-8 w-full  px-4">
      <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 ">
        <div className="flex flex-col justify-center">
          <h1 className="text-[#333333] lg:text-6xl md:text-5xl sm:text-4xl text-3xl font-bold">
            <span className="text-[#373737]">We are your</span>{' '}
            <span className="text-[#03228F]">Digital Transformation</span>{' '}
            <br /> <span className="text-[#373737]">Partner</span>
          </h1>
          <p className="text-[#747171] lg:text-xl pt-3 lg:pt-5 ">
            We combine digital expertise with a deep understanding of how
            industries operate to enable meaningful transformation and business
            process modernization.
          </p>
        </div>
        <div className="lg:ml-20 sm:ml-16">
          <img className="" src={HeroImage} alt="" />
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
