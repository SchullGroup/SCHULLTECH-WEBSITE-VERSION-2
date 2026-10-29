import React from 'react';
import Rectangle63 from '../../assets/Rectangle63.png';
import arrow from '../../assets/arrow.svg';
import { Link } from 'react-router-dom';
import RevealText from '../../components/anim/RevealText';
import Reveal from '../../components/anim/Reveal';
import RevealImage from '../../components/anim/RevealImage';

function CloudMigration() {
  return (
    <>
      <section className="py-8">
        <div className="bg-[#FFF6F6] w-full py-16">
          <div className="max-w-[1280px] mx-auto px-4 grid md:grid-cols-2">
            <div>
              <RevealImage src={Rectangle63} alt="schulltech" />
            </div>
            <div className="flex flex-col justify-center  md:ml-16 sm:ml-2 pt-8  md:pt-0">
              <RevealText as="h1" className="text-[#03228F] lg:text-3xl text-2xl font-bold">
                Intelligent Cloud Solutions
              </RevealText>
              <RevealText as="p" delay={0.15} className="text-[#747171]  pt-3 lg:pt-5 ">
                We help organizations bring applications to market faster
                through the cloud and reduce risk with consistent, secure and
                reliable deployments through automation and self-service. We
                help build, support and deploy across multi-cloud and existing
                IT platforms to maximize return on investment. In comparison to
                hosting on a local server, the cloud gives enterprises more
                freedom. Furthermore, if you require additional bandwidth, a
                cloud-based service may provide it immediately rather than
                requiring a complex (and costly) upgrade to your IT
                infrastructure.
              </RevealText>
              <Reveal delay={0.3} y={20} className="md:pt-4 pt-3">
                <Link
                  to={'/cloud-solutions'}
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

export default CloudMigration;
