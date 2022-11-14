import React from 'react';
import Kenny from '../../images/kenny.jpeg';
import Iyimide from '../../images/iyimide.jpeg';
import Tochi from '../../images/tochi.jpeg';
import Kene from '../../images/kene.jpeg';

function Team() {
  const teamInfo = [
    {
      img: Kenny,
      name: 'Kenny Oseni',
      position: 'Executive Director',
    },
    {
      img: Iyimide,
      name: 'Shola-Shittu',
      position: 'Lead Strategist',
    },
    {
      img: Tochi,
      name: 'Tochi Nwachukwu',
      position: 'Technology Lead',
    },
    {
      img: Kene,
      name: 'Kene Nwachukwu',
      position: 'Product Design Lead',
    },
  ];

  return (
    <>
      <section className="w-full px-4 py-8">
        <div className="max-w-[800px] mx-auto pb-8">
          <div className="flex flex-col justify-center  mx-auto pt-8 text-center">
            <h2 className="font-bold lg:text-4xl text-2xl text-[##373737]">
              Our Team Members
            </h2>
            <p className="pt-6 text-gray-600 ">
              At Schulltech, we believe that a solid team is made of
              well-rounded individuals. We can only provide top-notch services
              for you without initial self investment. This is why we cultivate
              a collaborative and stimulating work culture of diligence,
              respect, integrity and quality. Every member of our team is
              committed to doing what is right for the client.
            </p>
            <p className="pt-2 text-gray-600">
              We are confident in our capacity to bridge the gap between our
              clients’ present state and their potential.
            </p>
            <p className="pt-2 text-gray-600">
              A Sneak Peek at some of our people…
            </p>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto ">
          <div className="grid md:grid-cols-4 gap-8 pt-4">
            {teamInfo.map((info, index) => {
              const { img, name, position } = info;
              return (
                <>
                  <div
                    key={index}
                    className="bg-[#E7E7ED] mb-8 rounded-lg shadow-md md:max-w-sm"
                  >
                    <div className="flex flex-col justify-center text-center items-center">
                      <img className="rounded-t-lg p-4 " src={img} alt="" />

                      <div className="p-5 text-center">
                        <h5 className="mb-2 text-2xl font-bold text-[#373737]">
                          {name}
                        </h5>

                        <p className="mb-3 font-normal text-[#595959]">
                          {position}
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default Team;
