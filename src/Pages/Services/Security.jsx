import React from 'react';
import Rectangle65 from '../../assets/Rectangle65.png';
import arrow from '../../assets/arrow.svg';
import { Link } from 'react-router-dom';

function Security() {
  return (
    <>
      <section className="py-8">
        <div className="bg-[#FFF6F6] w-full py-16">
          <div className="max-w-[1280px] mx-auto px-4 grid md:grid-cols-2">
            <div>
              <img src={Rectangle65} alt="schulltech" />
            </div>
            <div className="flex flex-col justify-center md:ml-16 sm:ml-2 pt-8 md:pt-0">
              <h1 className="text-[#03228F] lg:text-3xl text-2xl font-bold">
                Security & Compliance
              </h1>
              <p className="text-[#747171]  pt-3 lg:pt-5 ">
                Schull Tech is a technology solutions company focused on
                securing Information Technology and Physical assets for public
                and private (Federal, Defense, Finance, Energy, and Higher
                Education) clients. We specialize in Computer Network Defense,
                Information Assurance and Technical Surveillance
                Countermeasures. Our Management framework is applied to delivery
                of all our solutions and helps improve the efficiency,
                operational capacity and security of our client’s environment.
                Take a moment to discover how our solutions can help your
                organization achieve your mission.
              </p>
              <Link
                to={'/security-compliance'}
                className="text-sm font-medium  text-[#2D47A2] md:pt-4 pt-3 font-semibold"
              >
                Learn More
                <img
                  className="inline-flex items-center pl-1"
                  src={arrow}
                  alt="schulltech arrow"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Security;
