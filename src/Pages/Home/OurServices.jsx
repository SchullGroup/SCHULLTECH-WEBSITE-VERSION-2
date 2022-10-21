import React from 'react';
import CarouselComponent from '../../components/CarouselComponent';
import MobileCarouselComponent from '../../components/MobileCarouselComponent';

function OurServices() {
  return (
    <>
      <section className="w-full py-16 px-4">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="text-[#373737] font-bold lg:text-3xl text-2xl">
            Our Service
          </h2>
          <p className="text-[#373737] pt-4 md:w-[50%]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div className="hidden lg:block">
            <CarouselComponent />
          </div>

          <div className="lg:hidden">
            <MobileCarouselComponent />
          </div>
        </div>
      </section>
    </>
  );
}

export default OurServices;
