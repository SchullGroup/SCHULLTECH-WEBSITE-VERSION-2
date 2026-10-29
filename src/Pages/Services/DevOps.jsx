import React from 'react';
import Rectangle64 from '../../assets/Rectangle64.png';
import arrow from '../../assets/arrow.svg';
import { Link } from 'react-router-dom';
import RevealText from '../../components/anim/RevealText';
import Reveal from '../../components/anim/Reveal';
import RevealImage from '../../components/anim/RevealImage';

function DevOps() {
  return (
    <>
      <section className="py-8">
        <div className="bg-[#FFF6F6] w-full py-16">
          <div className="max-w-[1280px] mx-auto px-4 grid md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <RevealText as="h1" className="text-[#03228F] lg:text-3xl text-2xl font-bold ">
                DevOps & Automation
              </RevealText>
              <RevealText as="p" delay={0.15} className="text-[#747171]  pt-3 lg:pt-5 ">
                Furthermore, if you require additional bandwidth, a cloud-based
                service may provide it immediately rather than requiring a
                complex (and costly) upgrade to your IT infrastructure.
                Businesses may avoid the upfront expenses and complexity of
                establishing and maintaining their own IT infrastructure by
                paying just for what they need, when they need it, thanks to
                cloud computing. Cloud computing services today include
                everything from basic storage, networking, and processing power
                to natural language processing and artificial intelligence, as
                well as common office applications.
              </RevealText>
              <Reveal delay={0.3} y={20} className="md:pt-4 pt-3">
                <Link
                  to={'/devOps-automation'}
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
            <div className="lg:ml-20 pt-8 md:pt-0">
              <RevealImage src={Rectangle64} alt="schulltech" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default DevOps;
