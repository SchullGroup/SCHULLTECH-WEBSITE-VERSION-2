import React from 'react';
import { Link } from 'react-router-dom';
import Carousel from 'react-elastic-carousel';
import screen1 from '../assets/bikoscreen.svg';
import screen2 from '../assets/schullscreen.svg';
import screen3 from '../assets/Group722a.svg';
import screen4 from '../assets/cloudscreen.svg';
import { handleRefresh } from '../RefreshPage';

function MobileAnimation() {
  const breakPoints = [
    { width: 100, itemsToShow: 1.1 },
    { width: 200, itemsToShow: 1.1 },
    { width: 300, itemsToShow: 1.14 },
    { width: 400, itemsToShow: 1.14 },
    { width: 500, itemsToShow: 1.14 },
    { width: 600, itemsToShow: 1.1 },
    { width: 700, itemsToShow: 1.1 },
    { width: 900, itemsToShow: 1.1 },
    { width: 1000, itemsToShow: 1.095 },
    { width: 1200, itemsToShow: 1 },
  ];

  const products = [
    {
      name: 'Biko Beta',
      category: 'Cloud Community',
      paragraph:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nos',
      image: screen1,
      link: '/biko-beta',
    },
    {
      name: 'Schull.io',
      category: 'Edu-Tech',
      paragraph:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nos',
      image: screen2,
      link: '/schull-io',
    },
    {
      name: 'Banks.La',
      category: 'Real Estate',
      paragraph:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nos',
      image: screen3,
      link: '/banksla',
    },
    {
      name: 'Cloud Paddie',
      category: 'Cloud Community',
      paragraph:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nos',
      image: screen4,
      link: '/cloud-paddie',
    },
  ];

  return (
    <>
      <div className="py-8">
        <Carousel
          verticalMode
          showArrows={false}
          easing="ease"
          tiltEasing="ease"
          pagination={false}
          breakPoints={breakPoints}
          itemPadding={[0, 12]}
        >
          {products.map((product) => ProductMobileDisplay(product))}
        </Carousel>
      </div>
    </>
  );
}

const ProductMobileDisplay = (product) => {
  const { name, category, paragraph, image, link } = product;

  return (
    <div className="flex flex-col">
      <Link onClick={handleRefresh} to={link}>
        <h3 className="text-2xl">{name}</h3>
        <p className="font-semibold text-[#373737]">{category}</p>
        <p className="text-[#373737] md:w-[75%]">{paragraph}</p>
        <img className="py-4" src={image} alt="schulltech" />
      </Link>
    </div>
  );
};

export default MobileAnimation;
