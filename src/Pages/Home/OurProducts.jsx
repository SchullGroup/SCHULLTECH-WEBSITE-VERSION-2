import React from 'react';
import ProductCarousel from '../../components/ProductCarousel';
import CaseStudiesCarousel from '../../components/CaseStudiesCarousel';

function OurProducts() {
  return (
    <>
      <section className="w-full py-10 px-4">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col items-center">
            <h2 className="text-[#373737] font-bold lg:text-3xl text-2xl">
              Our Case Studies
            </h2>
            <p className="text-[#373737] pt-4 text-center lg:w-[50%]">
              Our Multilingual, Interdisciplinary Team delivers highly rated
              digital solutions and identifies gaps in business operations. We
              assess each organization to provide and implement tailored
              solutions that meet their needs to optimize quality of care.
            </p>
          </div>
        </div>
      </section>

      <div className="py-16 max-w-[1280px] mx-auto">
        <hr />
        <CaseStudiesCarousel />
        <hr />
      </div>
    </>
  );
}

export default OurProducts;
