import React from 'react';
import Hand from '../../assets/image5.svg';
import HandCarousel from '../../components/HandCarousel';

function OurProducts() {
  return (
    <>
      <section className="w-full py-16 px-4">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="text-[#373737] font-bold lg:text-3xl text-2xl">
            Our Product
          </h2>
          <p className="text-[#373737] pt-4 md:w-[50%]">
            Our multilingual, interdisciplinary team works with various entities
            to deliver star ratings, provide digital solutions and identify gaps
            in business operations. We assess each organization to provide and
            implement tailored solutions that meet their needs to optimize
            quality of care.
          </p>

          <div className="md: hidden relative">
            <div className="relative">
              <div style={{ zIndex: -1 }}>
                <img src={Hand} alt="logo" />
              </div>
              <div
                style={{
                  position: 'absolute',
                  zIndex: 1,
                  left: 100,
                  // right: 100,
                  top: 410,
                }}
              >
                <div style={{ width: '500px' }}>
                  <HandCarousel />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default OurProducts;
