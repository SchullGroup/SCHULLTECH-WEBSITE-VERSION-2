import React, { useState } from "react";
import ArrowIcon from "../../assets/angle-arrow.svg";
import ProductCarousel from "../../components/ProductCarousel";
import CaseStudiesCarousel from "../../components/CaseStudiesCarousel";
import { webApps } from "../../constants/webApps";
import { Link } from "react-router-dom";
import { mobileApps } from "../../constants/mobileApps";
import { websites } from "../../constants/websites";
import RevealText from "../../components/anim/RevealText";
import Reveal from "../../components/anim/Reveal";
import RevealImage from "../../components/anim/RevealImage";

function OurProducts() {
  const productsFilters = [
    { name: "Web Apps", data: webApps },
    { name: "Mobile Apps", data: mobileApps },
    { name: "Websites", data: websites },
  ];
  const [selectedFilter, setSelectedFilter] = useState(productsFilters[0]);

  return (
    <div className="flex flex-col my-20">
      <section className="w-full px-4">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col items-center">
            <RevealText className="text-[#373737] font-bold lg:text-3xl text-2xl">
              Our Projects
            </RevealText>
            <Reveal as="p" delay={0.15} className="text-[#373737] pt-4 text-center lg:w-[65%]">
              Our team finds operational holes in businesses and provides highly
              regarded digital solutions. Our approach involves evaluating every
              business and offering customized solutions that address their
              requirements while maximizing care quality.
            </Reveal>
          </div>
        </div>
      </section>

      <div className="flex items-center my-14 self-center text-xs md:text-base space-x-7">
        {productsFilters.map((filter) => (
          <button
            key={filter.name}
            onClick={() => setSelectedFilter(filter)}
            className={`rounded-[2.5rem] py-2.5 px-4 font-semibold transition-all ${
              filter.name === selectedFilter.name
                ? "bg-accent text-white"
                : "bg-white text-accent border-[1.5px] border-dashed border-accent"
            }  `}
          >
            {filter.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-[90%] md:w-[85%] lg:w-[70%] self-center">
        {selectedFilter.data.map((item) => (
          <ProductCard item={item} key={item.link} />
        ))}
      </div>

      {/* <div className="max-w-[1280px] mx-auto">
        <CaseStudiesCarousel />
      </div> */}
    </div>
  );
}

export default OurProducts;

const ProductCard = ({ item }) => {
  const { link, img, name, paragraph, color } = item;
  return (
    <div className="flex flex-col">
      <RevealImage
        src={img}
        alt={name}
        imgClassName="object-cover object-top h-[25rem] w-full"
      />
      <div style={{ backgroundColor: `${color}` }} className="pt-8 pb-12 px-6">
        <div className="mb-[16px] flex justify-between items-start">
          <h3 className="text-[1.5rem] md:text-[2rem] font-semibold">{name}</h3>
          <img src={ArrowIcon} alt="" />
        </div>
        <p className="mb-4 line-clamp-2 min-h-[48px] text-xs md:text-base ">
          {paragraph}
        </p>
        {link.charAt(0) === "/" ? (
          <Link
            to={link}
            className="block w-fit px-6 py-2.5 rounded-lg text-xs md:text-sm font-semibold bg-white"
          >
            View Project
          </Link>
        ) : (
          <a
            className="block w-fit px-6 py-2.5 rounded-lg text-xs md:text-sm font-semibold bg-white"
            href={link}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Website
          </a>
        )}
      </div>
    </div>
  );
};
