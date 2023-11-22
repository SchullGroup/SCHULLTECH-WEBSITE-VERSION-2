import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Carousel from 'react-elastic-carousel';
import { serviceItem } from '../ourServiceData';
import CircleArrowRight from '../assets/circle-arrow-right.svg';
import CircleArrowLeft from '../assets/circle-arrow-left.svg';
import BikoImg from '../assets/biko-img.png';
import CloudPaddieImg from '../assets/cloud-paddie-img.png';
import BanksLaImg from '../assets/banks-la-img.png';
import SchullLmsImg from '../assets/schull-lms-img.png';
import KhunuImg from '../assets/khunu-img.png';
import SnitchItImg from '../assets/snitchit-img.png';
import ArrowIcon from '../assets/angle-arrow.svg';

function CaseStudiesCarousel() {
  const carouselRef = useRef(null);

  const caseStudies = [
    {
      img: BikoImg,
      name: 'Biko',
      paragraph:
        'Biko is a safe space that gives visibility to pregnant women who are financially vulnerable. With Biko, they will have access to financial support, and adequate information before, during and after birth, which will lead to a direct and measurable improvement in maternal and neonatal health outcomes.',
      link: '/biko',
      color: '#FEE2EF',
    },
    {
      img: CloudPaddieImg,
      name: 'Cloud Paddie',
      paragraph:
        'Cloud Paddie is a web platform whose aim is to reduce the cloud Devops talent deficit in the market by providing a community that connects highly skilled cloud engineers to prospective clients. These cloud engineers take on cloud engineering projects for clients in sub-saharan countries and solve various business problems.',
      link: '/cloud-paddie',
      color: '#E0FBF1',
    },
    {
      img: BanksLaImg,
      name: 'Banks.La',
      paragraph:
        ' Banks.la seeks the need of a customized facility management software, an apartment booking mobile application, and web application to give a unique seamless, classy, and luxurious experience to new and existing Banks.LA customers, while using any of the short let apartments.',
      link: '/banksla',
      color: '#FFE1DC',
    },
    {
      img: SchullLmsImg,
      name: 'Schull LMS',
      paragraph: 'The Schull learning management system',
      link: '/banksla',
      color: '#FFF9E1',
    },
    {
      img: KhunuImg,
      name: 'Khunu',
      paragraph:
        ' Banks.la seeks the need of a customized facility management software, an apartment booking mobile application, and web application to give a unique seamless, classy, and luxurious experience to new and existing Banks.LA customers, while using any of the short let apartments.',
      link: '/banksla',
      color: '#E3E6F1',
    },
    {
      img: SnitchItImg,
      name: 'Snitch IT',
      paragraph:
        ' Banks.la seeks the need of a customized facility management software, an apartment booking mobile application, and web application to give a unique seamless, classy, and luxurious experience to new and existing Banks.LA customers, while using any of the short let apartments.',
      link: '/banksla',
      color: '#F1DBFF',
    },
  ];

  const breakPoints = [
    { width: 100, itemsToShow: 1 },
    { width: 200, itemsToShow: 1 },
    { width: 300, itemsToShow: 1 },
    { width: 400, itemsToShow: 1 },
    { width: 500, itemsToShow: 1.2 },
    { width: 600, itemsToShow: 1.4 },
    { width: 700, itemsToShow: 1.8 },
    { width: 900, itemsToShow: 2.3 },
    { width: 1000, itemsToShow: 2.6 },
    { width: 1200, itemsToShow: 2.6 },
  ];

  return (
    <>
      <div className="pt-20">
        <Carousel
          ref={carouselRef}
          showArrows={false}
          easing="ease"
          tiltEasing="ease"
          pagination={false}
          breakPoints={breakPoints}
          itemPadding={[0, 8]}>
          {caseStudies.map((item) => Card(item))}
        </Carousel>

        {/* Carousel Buttons */}
        <div className="relative flex justify-center md:justify-end h-[120px]">
          <div className="w-fit flex gap-x-4 absolute md:right-0 px-4 lg:top-0 z-10 bg-[#f9f9f9] pt-8 pb-8">
            <div
              className="cursor-pointer"
              onClick={() => carouselRef.current.onPrevStart()}>
              <img src={CircleArrowLeft} alt="schulltech" />
            </div>

            <div
              className="cursor-pointer"
              onClick={() => carouselRef.current.onNextStart()}>
              <img
                className="cursor-pointer"
                src={CircleArrowRight}
                alt="schulltech"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const Card = (item) => {
  const { id, link, img, name, paragraph, color } = item;
  return (
    <div key={id}>
      <div>
        <div className="max-w-[453px] flex flex-col">
          <img src={img} alt="" className="h-[408px] object-cover" />
          <div
            style={{ backgroundColor: `${color}` }}
            className="pt-[34px] pb-[51px] px-[24px]">
            <span className="mb-[16px] flex justify-between items-start">
              <h3 className="text-[32px] font-semibold">{name}</h3>
              <img src={ArrowIcon} alt="" />
            </span>
            <p className="mb-[16px] line-clamp-2 min-h-[48px]">{paragraph}</p>
            <Link
              to={link}
              className="block w-fit px-[22px] py-[10px] rounded-lg font-[14px] font-semibold bg-white">
              View Case Study
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudiesCarousel;
