import React from 'react';
import Carousel from 'react-elastic-carousel';
import screen1 from '../assets/screen.svg';

function MobileAnimation() {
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

  const products = [
    {
      name: 'Biko Beta',
      category: 'Cloud Community',
      paragraph:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nos',
      image: screen1,
    },
    {
      name: 'Schull.io',
      category: 'Edu-Tech',
      paragraph:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nos',
      image: screen1,
    },
  ];

  return (
    <>
      <div className="pt-20">
        <Carousel
          showArrows={false}
          easing="ease"
          tiltEasing="ease"
          pagination={false}
          breakPoints={breakPoints}
          itemPadding={[0, 12]}
        >
          {products.map((product) => ProductMobileDisplay(item))}
        </Carousel>
      </div>
    </>
  );
}

const ProductMobileDisplay = (product) => {
  const { name, category, paragraph, image } = product;

  return (
    <div className="flex flex-col">
      <h3 className="text-2xl">{name}</h3>
      <p className="font-semibold">{category}</p>
      <p>{paragraph}</p>
    </div>
  );
};

export default MobileAnimation;
