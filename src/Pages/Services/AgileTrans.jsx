import React from 'react';
import Rectangle61 from '../../assets/Rectangle61.png';
import arrow from '../../assets/arrow.svg';
import { Link } from 'react-router-dom';
import RevealText from '../../components/anim/RevealText';
import Reveal from '../../components/anim/Reveal';
import RevealImage from '../../components/anim/RevealImage';

function AgileTrans() {
  return (
    <>
      <section className="py-8">
        <div className="bg-[#FFF6F6] w-full py-16">
          <div className="max-w-[1280px] mx-auto px-4 grid md:grid-cols-2">
            <div>
              <RevealImage src={Rectangle61} alt="schulltech" />
            </div>
            <div className="flex flex-col justify-center md:ml-16 sm:ml-2 pt-8 md:pt-0">
              <RevealText as="h1" className="text-[#03228F] lg:text-3xl text-2xl font-bold">
                Agile Transformation
              </RevealText>
              <RevealText as="p" delay={0.15} className="text-[#747171]  pt-3 lg:pt-5 ">
                We offer agile transformation that enables organizations to be
                more reactive, do more with less, and better serve the interests
                of their customers. To do it well, an agile transformation
                requires significant support, resources, and time, not to
                mention the commitment to stick it out when things get bumpy and
                that is where we come in.
              </RevealText>
              <Reveal delay={0.3} y={20} className="md:pt-4 pt-3">
                <Link
                  to={'/agile-transformation'}
                  className="group text-sm text-[#2D47A2] font-semibold"
                >
                  Learn More
                  <img
                    className="inline-flex items-center pl-1 transition-transform duration-300 group-hover:translate-x-1"
                    src={arrow}
                    alt="schulltech arrow"
                  />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AgileTrans;
