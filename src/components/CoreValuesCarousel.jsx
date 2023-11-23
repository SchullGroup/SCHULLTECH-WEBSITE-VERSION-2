import React from 'react';
import Carousel from 'react-elastic-carousel';
import { coreValuesInfo } from '../coreValuesData.';

function CoreValuesCarousel() {
  const breakPoints = [
    { width: 100, itemsToShow: 1.1 },
    { width: 200, itemsToShow: 1.1 },
    { width: 300, itemsToShow: 1.2 },
    { width: 400, itemsToShow: 1.2 },
    { width: 500, itemsToShow: 1.8 },
    { width: 600, itemsToShow: 2.2 },
    { width: 700, itemsToShow: 2.2 },
    { width: 900, itemsToShow: 2.3 },
    { width: 1000, itemsToShow: 2.6 },
    { width: 1200, itemsToShow: 2.6 },
  ];

  return (
    <>
      <Carousel
        showArrows={false}
        easing="ease"
        tiltEasing="ease"
        // pagination={false}
        breakPoints={breakPoints}
        itemPadding={[0, 6]}
      >
        {coreValuesInfo.map((info) => {
          const { icon, value, text } = info;

          return (
            <>
              <div className="p-4 mb-8 bg-white rounded-md border border-white shadow-md h-[300px]">
                <div className="py-4">
                  <img className="mt-2" src={icon} alt="" />

                  <h5 className="pt-3 text-xl md:text-2xl font-semibold">
                    {value}
                  </h5>

                  <p className="pt-3 text-gray-600">{text}</p>
                </div>
              </div>
            </>
          );
        })}
      </Carousel>
    </>
  );
}

export default CoreValuesCarousel;
