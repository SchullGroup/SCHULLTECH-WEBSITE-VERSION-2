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
        'Biko is a safe space that gives visibility to pregnant women who are financially vulnerable. With Biko, they will have access to financial support, and adequate information before, during and after birth, which will lead to a direct and measurable improvement in maternal and neonatal health outcomes.',
      link: '/biko',
      color: '#E80976',
    },
    {
      img: BanksLaImg,
      name: 'Banks.La',
      category: 'Real Estate',
      paragraph:
        ' Banks.la seeks the need of a customized facility management software, an apartment booking mobile application, and web application to give a unique seamless, classy, and luxurious experience to new and existing Banks.LA customers, while using any of the short let apartments.',
      link: '/banksla',
      color: '#F04D22',
    },
    {
      img: CloudPaddieImg,
      name: 'Cloud Paddie',
      category: 'Cloud Community',
      paragraph:
        'Cloud Paddie is a web platform whose aim is to reduce the cloud Devops talent deficit in the market by providing a community that connects highly skilled cloud engineers to prospective clients. These cloud engineers take on cloud engineering projects for clients in sub-saharan countries and solve various business problems.',
      link: '/cloud-paddie',
      color: '#6698FF',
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
            const { img, name, category, paragraph, link, color } = product;
            return (
              <>
                <div className="max-w-[1280px] px-2 grid md:grid-cols-2 gap-x-24">
                  <div>
                    <img src={img} alt="schulltech" />
                  </div>

                  <div className="flex flex-col justify-center pt-8 md:pt-0">
                    <h1
                      style={{ color: color }}
                      className="lg:text-4xl  text-2xl font-bold"
                    >
                      {name}
                    </h1>
                    <h4 className="text-[#373737] lg:text-lg pt-1 font-bold">
                      {category}
                    </h4>
                    <p className="text-[#373737] pt-4 ">{paragraph}</p>

                    <Link className="w-[193px]" to={link}>
                      <button
                        style={{ backgroundColor: color }}
                        className="text-white  px-10 rounded-md text-sm  my-7 md:mx-0 py-3"
                      >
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
        <div className=" flex gap-x-4 md:relative px-4 md:left-[440px] lg:left-[545px] xl:left-[670px] lg:top-[-100px] z-10 bg-[#f9f9f9] pt-8 pb-8">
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
