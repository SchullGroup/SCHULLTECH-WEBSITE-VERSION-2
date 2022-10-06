import React from 'react';
import Rectangle64 from '../../assets/Rectangle64.png';
import arrow from '../../assets/arrow.svg';
import { Link } from 'react-router-dom';

function DevOps() {
  return (
    <>
      <section className="py-8">
        <div className="bg-[#FFF6F6] w-full py-16">
          <div className="max-w-[1280px] mx-auto px-4 grid md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <h1 className="text-[#03228F] lg:text-3xl text-2xl font-bold ">
                DevOps & Automation
              </h1>
              <p className="text-[#747171]  pt-3 lg:pt-5 ">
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
              </p>
              <Link
                to={'/devOps-automation'}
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
            <div className="lg:ml-20 pt-8 md:pt-0">
              <img src={Rectangle64} alt="schulltech" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default DevOps;
