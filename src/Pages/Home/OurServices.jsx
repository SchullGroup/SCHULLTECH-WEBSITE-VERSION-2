import React from 'react';
import ServiceCarousel from '../../components/ServiceCarousel';
import MobileServiceCarousel from '../../components/MobileServiceCarousel';

function OurServices() {
  return (
    <>
      <section className="w-full py-16 px-4 bg-[#E3E6F1]">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col items-center">
            <h2 className="text-[#373737] font-bold lg:text-3xl text-2xl">
              Our Services
            </h2>
            <p className="text-[#373737] pt-4 text-center md:w-[50%]">
              SchullTech offers services that are tried, tested and trusted .
              Our design build framework provides solutions powered by
              intelligent and seamless technology.
            </p>
          </div>

          <div className="hidden lg:block">
            <ServiceCarousel />
          </div>
        </div>
      </section>
      <div className="lg:hidden pb-16 ">
        <MobileServiceCarousel />
      </div>
    </>
  );
}

export default OurServices;
