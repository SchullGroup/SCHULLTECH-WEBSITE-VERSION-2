import React from 'react';
import { Link } from 'react-router-dom';
import Carousel from 'react-elastic-carousel';
import { serviceItem } from '../ourServiceData';

function MobileServiceCarousel() {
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
      <div className="">
        <Carousel
          showArrows={false}
          easing="ease"
          tiltEasing="ease"
          pagination={false}
          breakPoints={breakPoints}
          itemPadding={[0, 6]}
        >
          {serviceItem.map((item) => Card(item))}
        </Carousel>
      </div>
    </>
  );
}

const Card = (item) => {
  const { id, link, bgImage, title, paragraph } = item;
  return (
    <div key={id}>
      <div
        className="h-[320px] md:h-[400px]"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          // height: '350px',
        }}
      >
        <div className="flex flex-col  p-4">
          <h4 className="pt-8 text-[#373737] font-bold text-lg">{title}</h4>

          <p className="text-[#747171] pt-4 text-sm">{paragraph}</p>

          <Link
            to={link}
            className="inline-flex items-center pt-6 text-sm font-medium text-center text-[#2D47A2] "
          >
            Learn more
            <svg
              aria-hidden="true"
              className="ml-2 -mr-1 w-4 h-4"
              fill="currentColor"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              ></path>
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MobileServiceCarousel;
