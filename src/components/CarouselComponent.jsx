import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Carousel from 'react-elastic-carousel';
import CMbg from '../assets/CMbg.png';
import SCbg from '../assets/SCbg.png';
import DIEbg from '../assets/DI&Ebg.png';
import SDIEbg from '../assets/SD&IEbg.png';
import CMIcon from '../assets/svg1.png';
import SCIcon from '../assets/svg2.png';
import DIIcon from '../assets/svg3.png';
import SDIcon from '../assets/svg4.png';
import { handleRefresh } from '../RefreshPage';

function CarouselComponent() {
  const sliderRef = useRef(null);
  console.log(sliderRef.current);
  const breakPoints = [
    { width: 100, itemsToShow: 1 },
    { width: 200, itemsToShow: 1 },
    { width: 300, itemsToShow: 1 },
    { width: 400, itemsToShow: 1 },
    { width: 500, itemsToShow: 1.8 },
    { width: 600, itemsToShow: 2.2 },
    { width: 700, itemsToShow: 2.2 },
    { width: 900, itemsToShow: 2.3 },
    { width: 1000, itemsToShow: 2.6 },
    { width: 1200, itemsToShow: 2.6 },
  ];

  const serviceItem = [
    {
      id: 1,
      link: '/cloud-migration',
      bgImage: CMbg,
      bgIcon: CMIcon,
      title: 'Cloud Migration ',
      paragraph:
        'We help organizations bring applications to market faster through the cloud and reduce risk with consistent, secure and reliable deployments through automation and self-service. ',
    },
    {
      id: 2,
      link: '/security-compliance',
      bgImage: SCbg,
      bgIcon: SCIcon,
      title: 'Security Compliance',
      paragraph:
        'Schull Tech is a technology solutions company focused on securing Information Technology and Physical assets for public and private (Federal, Defense, Finance, Energy, and Higher Education) clients.',
    },
    {
      id: 3,
      link: '/data-analytics',
      bgImage: DIEbg,
      bgIcon: DIIcon,
      title: 'Data Intelligence & Engineering ',
      paragraph:
        'We use data analytics tools to give deep business insights geared towards process optimization.',
    },
    {
      id: 4,
      link: 'software-development',
      bgImage: SDIEbg,
      bgIcon: SDIcon,
      title: 'Software  Development & Integration Engineering  ',
      paragraph:
        'We make our process flows efficient, minimizing downtime, and improving  service  delivery to your customers.',
    },
  ];
  return (
    <>
      <div className="pt-20">
        <Carousel
          ref={sliderRef}
          // showArrows={false}
          easing="ease"
          tiltEasing="ease"
          pagination={false}
          breakPoints={breakPoints}
          itemPadding={[0, 10]}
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
          backgroundImage: `url(${bgImage})`,
          height: '529px',
          // width: '479px',
        }}
      >
        <div className="flex flex-col  p-4 lg:p-8">
          <h4 className="pt-24 text-[#373737] font-bold lg:text-xl text-lg">
            {title}
          </h4>
          <p className="text-[#747171] pt-[40px]">{paragraph}</p>

          <Link
            onClick={handleRefresh}
            to={link}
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
          </Link>

          <img
            src={bgIcon}
            alt=""
            className="md:hidden"
            style={{
              position: 'relative',
              width: '40px',
              height: '40px',
              top: '50px',
              left: '150px',
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CarouselComponent;
