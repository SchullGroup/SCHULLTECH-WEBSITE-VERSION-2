import React from 'react';
import Rectangle66 from '../../assets/Rectangle66.png';
import arrow from '../../assets/arrow.svg';
import { Link } from 'react-router-dom';
import RevealText from '../../components/anim/RevealText';
import RevealImage from '../../components/anim/RevealImage';

function PMAAS() {
  return (
    <>
      <section className="py-8">
        <div className="bg-[#FFF6F6] w-full py-16">
          <div className="max-w-[1280px] mx-auto px-4 grid md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <RevealText as="h1" className="text-[#03228F] lg:text-3xl text-2xl font-bold ">
                PMAAS
              </RevealText>
              <RevealText as="p" delay={0.15} className="text-[#747171]  pt-3 lg:pt-5 ">
                PMAAS, or project management as a service, is not a new concept.
                Over the last few years, the market has shifted away from pure
                product-based businesses and toward service-based businesses.
                Market participants reacted. Automakers, for example, have
                shifted their positioning from selling automobiles to providing
                mobility or transportation as a service. Even though project
                management is already a part of the services landscape, it was
                not overlooked.
              </RevealText>
              {/* <div className="text-sm font-medium  text-[#2D47A2] md:pt-4 pt-3 font-semibold">
                Learn More
                <img
                  className="inline-flex items-center pl-1"
                  src={arrow}
                  alt="schulltech arrow"
                />
              </div> */}
            </div>
            <div className="lg:ml-20  pt-8 md:pt-0">
              <RevealImage src={Rectangle66} alt="schulltech" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default PMAAS;
