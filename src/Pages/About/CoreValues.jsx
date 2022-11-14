import React from 'react';
import CoreValuesCarousel from '../../components/CoreValuesCarousel';
import { coreValuesInfo } from '../../coreValuesData.';

function CoreValues() {
  return (
    <>
      <section
        className="w-full px-4 py-16 hidden md:block"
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
          <div className="grid md:grid-cols-2 gap-x-6">
            {coreValuesInfo.map((info) => {
              const { icon, value, text } = info;

              return (
                <>
                  <div className="p-8 mb-8 bg-white  rounded-md border border-white shadow-md">
                    <div className="py-4">
                      <img className="mt-2" src={icon} alt="" />

                      <h5 className="pt-3 text-2xl text-xl font-semibold">
                        {value}
                      </h5>

                      <p className="pt-3 text-gray-600">{text}</p>
                    </div>
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </section>

      {/* MOBILE SCREEN */}

      <div className="md:hidden">
        <div className="flex flex-col  mx-auto py-8 text-center">
          <h2 className="font-bold text-2xl text-[#373737]">Our Core Values</h2>
          <p className="pt-6  text-[#01071DB2] w-[76%] mx-auto">
            Our values are what we believe in, we say what we do and we do what
            we say.
          </p>
        </div>

        <CoreValuesCarousel />
      </div>
    </>
  );
}

export default CoreValues;
