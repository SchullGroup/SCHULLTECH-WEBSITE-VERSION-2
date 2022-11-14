import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import Carousel from 'react-elastic-carousel';
import BikoImg from '../assets/pregnant-woman.png';
import BanksLaImg from '../assets/realestate-dail.png';
import CloudPaddieImg from '../assets/cloudpaddie.png';
import SchullImg from '../assets/cloud-students.png';
import CircleArrowRight from '../assets/circle-arrow-right.svg';
import CircleArrowLeft from '../assets/circle-arrow-left.svg';

function ProductCarousel() {
  const carouselRef = useRef(null);

  const breakPoints = [
    { width: 100, itemsToShow: 1 },
    { width: 200, itemsToShow: 1 },
    { width: 300, itemsToShow: 1 },
    { width: 400, itemsToShow: 1 },
    { width: 500, itemsToShow: 1 },
    { width: 600, itemsToShow: 1 },
    { width: 700, itemsToShow: 1 },
    { width: 900, itemsToShow: 1 },
    { width: 1000, itemsToShow: 1 },
    { width: 1200, itemsToShow: 1 },
  ];

  const products = [
    {
      img: BikoImg,
      name: 'Biko',
      category: 'Health App',
      paragraph:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.',
      link: '/biko-beta',
    },
    {
      img: BanksLaImg,
      name: 'Banks.La',
      category: 'Real Estate',
      paragraph:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.',
      link: '/banksla',
    },
    {
      img: CloudPaddieImg,
      name: 'Cloud Paddie',
      category: 'Cloud Community',
      paragraph:
        'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.',
      link: '/cloud-paddie',
    },
    // {
    //   img: SchullImg,
    //   name: 'Schull.io',
    //   category: 'Edu-Tech',
    //   paragraph:
    //     'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo consequat.',
    //   link: '/schull-io',
    // },
  ];

  return (
    <>
      <div className="py-20">
        <Carousel
          ref={carouselRef}
          showArrows={false}
          easing="ease"
          tiltEasing="ease"
          pagination={false}
          breakPoints={breakPoints}
        >
          {products.map((product) => {
            const { img, name, category, paragraph, link } = product;
            return (
              <>
                <div className="max-w-[1280px] px-2 grid md:grid-cols-2 gap-x-24">
                  <div>
                    <img src={img} alt="Biko" />
                  </div>

                  <div className="flex flex-col justify-center pt-8 md:pt-0">
                    <h1 className="lg:text-4xl  text-2xl font-bold">{name}</h1>
                    <h4 className="text-[#373737] lg:text-lg pt-1">
                      {category}
                    </h4>
                    <p className="text-[#373737] pt-4 ">{paragraph}</p>

                    <Link className="w-[193px]" to={link}>
                      <button className="text-white bg-[#03228F] px-10 rounded-md text-sm  my-7 md:mx-0 py-3">
                        View Case Study
                      </button>
                    </Link>
                  </div>
                </div>
              </>
            );
          })}
        </Carousel>

        {/* Carousel Buttons */}
        <div className=" flex gap-x-4 md:relative px-4 md:left-[440px] lg:left-[545px] xl:left-[670px] lg:top-[-100px] z-30 bg-[#f9f9f9] pt-8 pb-8">
          <div
            className="cursor-pointer"
            onClick={() => carouselRef.current.onPrevStart()}
          >
            <img src={CircleArrowLeft} alt="schulltech" />
          </div>

          <div
            className="cursor-pointer"
            onClick={() => carouselRef.current.onNextStart()}
          >
            <img
              className="cursor-pointer"
              src={CircleArrowRight}
              alt="schulltech"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductCarousel;
