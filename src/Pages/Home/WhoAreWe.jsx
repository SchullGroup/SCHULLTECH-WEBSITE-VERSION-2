import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../assets/rectangle.png';
import { handleRefresh } from '../../RefreshPage';

function WhoAreWe() {
  return (
    <>
      <section className="w-full py-16 px-4 bg-[#2D47A2] text-white ">
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-2">
          <div className="flex flex-col justify-center">
            <h2 className="font-bold lg:text-3xl text-2xl">Who Are We</h2>
            <p className="pt-8 md:w-[85%]">
              We pride ourselves in being the digital business transformation
              partner of choice, utilizing human-centered design and
              customer-focused approach to bring about the disruptive power of
              technology that will help our partners improve their operational
              effectiveness through digital transformation.
            </p>
            <Link onClick={handleRefresh} to={'/about'}>
              <button className="text-[#2D47A2] bg-white w-[140px] rounded-md text-sm  my-8  md:mx-0 py-3 ">
                Learn More
              </button>
            </Link>
          </div>
          <div>
            <img className="md:block xl:ml-20 md:ml-0" src={Image} alt="" />
          </div>
        </div>
      </section>
    </>
  );
}

export default WhoAreWe;
