import React from 'react';
import DIcon from '../../assets/Group184.svg';
import RIcon from '../../assets/Group185.svg';
import IIcon from '../../assets/Group186.svg';
import QIcon from '../../assets/Group187.svg';

function CoreValues() {
  return (
    <>
      <section
        className="w-full px-4 py-16"
        style={{
          backgroundColor: 'rgba(232, 237, 255, 0.2)',
        }}
      >
        <div className="max-w-[800px] mx-auto pb-8">
          <div className="flex flex-col justify-center  mx-auto pt-8 text-center">
            <h2 className="font-bold lg:text-4xl text-2xl text-[#373737]">
              Our Core Values
            </h2>
            <p className="pt-6  text-[#01071DB2]">
              Our values are what we believe in, we say what we do and we do
              what we say.
            </p>
          </div>
        </div>

        <div className="max-w-[1100px] mx-auto pt-16">
          <div className="md:flex gap-8">
            <div className="p-8 mb-8 bg-white  rounded-md border border-white shadow-md lg:w-[545px]">
              <div className="py-4">
                <img className="mt-4" src={DIcon} alt="" />
                <h5 className="pt-3 text-2xl text-xl font-semibold">
                  Deligence
                </h5>

                <p className="pt-3 text-gray-600">
                  We are committed to maintaining an attitude of excellence at
                  all times, both within and outside of the organization.
                </p>
              </div>
            </div>

            <div className="p-8 mb-8 bg-white  rounded-md border border-white shadow-md lg:w-[545px]">
              <div className="py-4">
                <img className="mt-4" src={RIcon} alt="" />
                <h5 className="pt-3 text-2xl text-xl font-semibold">Respect</h5>
                <p className="pt-3 text-gray-600">
                  We pledge to treat each other with equity, dignity, and
                  respect, regardless of our background, gender, or life
                  preferences.
                </p>
              </div>
            </div>
          </div>
          <div className="md:flex gap-8">
            <div className="p-8 mb-8 bg-white rounded-md border border-white shadow-md lg:w-[545px]">
              <div className="py-4">
                <img className="mt-4" src={IIcon} alt="" />
                <h5 className="pt-3 text-2xl text-xl font-semibold">
                  Intergrity
                </h5>
                <p className="pt-3 text-gray-600 w-">
                  Everything we stand for is based on truth and honesty: We say
                  , what we do and do what we say.
                </p>
              </div>
            </div>

            <div className="p-8 mb-8 bg-white  rounded-md border border-white shadow-md lg:w-[545px]">
              <div className="py-4">
                <img className="mt-4" src={QIcon} alt="" />
                <h5 className="pt-3 text-2xl text-xl font-semibold">Quality</h5>
                <p className="pt-3 text-gray-600">
                  We are committed to delivering the best at all times and have
                  no-compromise operating model.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default CoreValues;
