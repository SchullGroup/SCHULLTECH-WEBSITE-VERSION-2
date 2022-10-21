import React from 'react';
// import MrOseni from '../../images/MrOseni.jpeg';
// import IyimideShittu from '../../images/IyimideShittu.jpeg';
// import TochiNwachukwu from '../../images/TochiNwachukwu.jpeg';
import TeamImg from '../../images/Rectangle69.png';

function Team() {
  return (
    <>
      <section className="w-full px-4 py-8">
        <div className="max-w-[800px] mx-auto pb-8">
          <div className="flex flex-col justify-center  mx-auto pt-8 text-center">
            <h2 className="font-bold lg:text-4xl text-2xl text-[##373737]">
              Our Team Members
            </h2>
            <p className="pt-6 text-gray-600">
              With more than 20 years of software development and delivery
              experience within our team, Schull technologies guarantee top
              notch deliverables.
            </p>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto ">
          <div className="md:flex gap-8">
            <div className="bg-[#E7E7ED] mb-8 rounded-lg shadow-md md:max-w-sm">
              <div className="flex flex-col justify-center text-center items-center">
                <img className="rounded-t-lg p-4 " src={TeamImg} alt="" />

                <div className="p-5 text-center">
                  <h5 className="mb-2 text-2xl font-bold text-[#373737]">
                    Kenny Oseni
                  </h5>

                  <p className="mb-3 font-normal text-[#595959]">
                    Executive Director
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#E7E7ED] mb-8 rounded-lg shadow-md md:max-w-sm">
              <div className="flex flex-col justify-center text-center items-center">
                <img className="rounded-t-lg p-4 " src={TeamImg} alt="" />

                <div className="p-5 text-center">
                  <h5 className="mb-2 text-2xl font-bold text-[#373737]">
                    Shola-Shittu
                  </h5>

                  <p className="mb-3 font-normal text-[#595959]">
                    Lead Strategist
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#E7E7ED] mb-8 rounded-lg shadow-md md:max-w-sm">
              <div className="flex flex-col justify-center text-center items-center">
                <img className="rounded-t-lg p-4 " src={TeamImg} alt="" />

                <div className="p-5 text-center">
                  <h5 className="mb-2 text-2xl font-bold text-[#373737]">
                    Tochi Nwachukwu
                  </h5>

                  <p className="mb-3 font-normal text-[#595959]">
                    Technology Lead
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#E7E7ED] mb-8 rounded-lg shadow-md md:max-w-sm">
              <div className="flex flex-col justify-center text-center items-center">
                <img className="rounded-t-lg p-4 " src={TeamImg} alt="" />

                <div className="p-5 text-center">
                  <h5 className="mb-2 text-2xl font-bold text-[#373737]">
                    Kene Nwachukwu
                  </h5>

                  <p className="mb-3 font-normal text-[#595959]">
                    Product Design Lead
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Team;
