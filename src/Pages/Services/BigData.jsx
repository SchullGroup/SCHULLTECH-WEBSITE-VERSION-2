import React from 'react';
import Rectangle62 from '../../assets/Rectangle62.png';
import arrow from '../../assets/arrow.svg';
import { Link } from 'react-router-dom';
import RevealText from '../../components/anim/RevealText';
import Reveal from '../../components/anim/Reveal';
import RevealImage from '../../components/anim/RevealImage';

function BigData() {
  return (
    <>
      <section className="py-8">
        <div className="bg-[#FFF6F6] w-full py-16">
          <div className="max-w-[1280px] mx-auto px-4 grid md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <RevealText as="h1" className="text-[#03228F] lg:text-3xl text-2xl font-bold ">
                Big Data & Analytics
              </RevealText>
              <RevealText as="p" delay={0.15} className="text-[#747171]  pt-3 lg:pt-5 ">
                We assist enterprises and their leadership in achieving
                enterprise agile transformation and maturity through the use of
                Devops, security, and analytics. We also use creative technology
                to help firms evolve to meet client expectations and empower
                staff to be more productive and efficient. Our experienced and
                cross-functional team helps businesses manage the difficult
                transition from outdated systems and ways of working to
                platforms and solutions that enable rapid and high-quality
                adaption.
              </RevealText>
              <Reveal delay={0.3} y={20} className="md:pt-4 pt-3">
                <Link
                  to={'/data-analytics'}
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
              <RevealImage src={Rectangle62} alt="schulltech" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default BigData;
