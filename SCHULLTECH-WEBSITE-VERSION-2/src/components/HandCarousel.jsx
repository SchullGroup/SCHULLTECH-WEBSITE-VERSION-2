import React from 'react';
import Carousel from 'react-elastic-carousel';
import CMbg from '../assets/CMbg.png';
import SCbg from '../assets/SCbg.png';
import DIEbg from '../assets/DI&Ebg.png';
import SDIEbg from '../assets/SD&IEbg.png';

function HandCarousel() {
  const breakPoints = [
    // { width: 100, itemsToShow: 1.1 },
    // { width: 200, itemsToShow: 1.1 },
    // { width: 300, itemsToShow: 1.2 },
    // { width: 400, itemsToShow: 1.2 },
    // { width: 500, itemsToShow: 1.8 },
    // { width: 600, itemsToShow: 2.2 },
    // { width: 700, itemsToShow: 2.2 },
    // { width: 900, itemsToShow: 1 },
    // { width: 1000, itemsToShow: 1 },
    { width: 0, itemsToShow: 1 },
  ];

  const serviceItem = [
    {
      id: 1,
      link: '/cloud-migration',
      bgImage: CMbg,
      title: 'Cloud Migration ',
    },
    {
      id: 2,
      link: '/security-compliance',
      bgImage: SCbg,
      title: 'Security Compliance',
    },
    {
      id: 3,
      link: '/data-intelligence-engineering',
      bgImage: DIEbg,
      title: 'Data Intelligence & Engineering ',
    },
    {
      id: 4,
      link: 'software-dev-integration-engineering',
      bgImage: SDIEbg,
      title: 'Software  Development & Integration Engineering  ',
      paragraph:
        'We make our process flows efficient, minimizing downtime, and improving  service  delivery to your customers.',
    },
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
          itemPadding={[0, 12]}
        >
          {serviceItem.map((item) => Card(item))}
        </Carousel>
      </div>
    </>
  );
}

const Card = (item) => {
  const { id, link, bgImage, bgIcon, title, paragraph } = item;
  return (
    <div key={id}>
      <div
        style={{
          backgroundColor: 'red',
          height: '393px',
          width: '500px',
        }}
      >
        <div className="flex flex-col  p-4 lg:p-8">
          <h4 className="pt-24 text-[#373737] font-bold lg:text-xl text-lg">
            {title}
          </h4>
          <a
            href={link}
            className="inline-flex items-center pt-6  text-sm font-medium text-center text-[#2D47A2] "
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
          </a>
        </div>
      </div>
    </div>
  );
};

export default HandCarousel;
