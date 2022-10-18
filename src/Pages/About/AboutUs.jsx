import React from 'react';
import AboutUsImage from '../../assets/Rectangle53.png';
import MobileImage from '../../assets/Rectangle7x.png';

function AboutUs() {
  return (
    <>
      <section className="w-full px-4 py-20">
        <div className="max-w-[800px] mx-auto">
          <div className="flex flex-col justify-center  mx-auto  text-center">
            <h2 className="font-bold lg:text-4xl text-2xl text-[#373737]">
              About Us
            </h2>
            <p className="pt-8  text-[#01071DB2]">
              We pride ourselves in being the digital business transformation
              partner of choice, utilizing human-centered design and
              customer-focused approach to bring about the disruptive power of
              technology that will help our partners improve their operational
              effectiveness through digital transformation.
            </p>
          </div>
        </div>
        <div className="max-w-[1100px] mx-auto pt-16 w-full item-center hidden sm:block">
          <img src={AboutUsImage} alt="schulltech" />
        </div>
        <div className="sm:hidden mx-auto pt-8">
          <img className="mx-auto" src={MobileImage} alt="schulltech" />
        </div>
      </section>
    </>
  );
}

export default AboutUs;
