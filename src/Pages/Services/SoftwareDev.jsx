import React from 'react';
import Rectangle60 from '../../assets/Rectangle60.png';
import arrow from '../../assets/arrow.svg';
import { Link } from 'react-router-dom';
import RevealText from '../../components/anim/RevealText';
import Reveal from '../../components/anim/Reveal';
import RevealImage from '../../components/anim/RevealImage';

function SoftwareDev() {
  return (
    <>
      <section className="py-8">
        <div className="bg-[#FFF6F6] w-full py-16">
          <div className="max-w-[1280px] mx-auto px-4 grid md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <RevealText as="h1" className="text-[#03228F] lg:text-3xl text-2xl font-bold xl:w-[75%] ">
                Software Development & Integration Engineering
              </RevealText>
              <RevealText as="p" delay={0.15} className="text-[#747171]  pt-3 lg:pt-5 ">
                We assist organizations in determining, developing, and
                deploying the appropriate software, as well as developing
                market-facing applications for web and mobile using our proven
                agile approach to help organizations quickly respond to customer
                wants and needs while creating more relevant and stronger
                experiences.
              </RevealText>
              <Reveal delay={0.3} y={20} className="md:pt-4 pt-3">
                <Link
                  to={'/software-development'}
                  className="group text-sm font-medium  text-[#2D47A2]"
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
            <div className="lg:ml-20 pt-8 md:pt-0">
              <RevealImage src={Rectangle60} alt="schulltech" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default SoftwareDev;
