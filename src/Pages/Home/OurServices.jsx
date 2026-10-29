import { Link } from "react-router-dom";
import ServiceCarousel from "../../components/ServiceCarousel";
import MobileServiceCarousel from "../../components/MobileServiceCarousel";
import { services } from "../../ourServiceData";
import RevealText from "../../components/anim/RevealText";
import Reveal from "../../components/anim/Reveal";

function OurServices() {
  return (
    <>
      <section className="w-full pt-[90px] pb-[160px] px-4 bg-[#E3E6F1]">
        <div className="max-w-[1280px] mx-auto">
          <div className="mb-[81px] flex flex-col items-center">
            <RevealText className="text-[#373737] font-bold lg:text-3xl text-2xl">
              Our Services
            </RevealText>
            <Reveal as="p" delay={0.15} className="text-[#373737] pt-4 text-center md:w-[50%]">
              At Schull Technologies, we deliver proven, enterprise-grade
              solutions through our intelligent design-build framework. Our
              services combine innovation, security, and agility to help
              businesses thrive in a digitally driven world.
            </Reveal>
          </div>
          <Reveal
            stagger={0.1}
            className="w-fit mx-auto grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-[66px]"
          >
            {services.map((service) => (
              <div key={service.id} className="lg:text-left text-center">
                <div className="w-[61px] h-[61px] rounded-[25px] grid place-items-center mb-[50px] mx-auto lg:mx-0">
                  <img
                    src={service.icon}
                    className="w-full h-full object-contain"
                    alt=""
                  />
                </div>
                <div className="grid gap-[9px]">
                  <p className="font-bold text-xl text-black">
                    {service.title}
                  </p>
                  <p className="text-sm text-[#4B4F63]">{service.paragraph}</p>
                </div>
              </div>
            ))}
          </Reveal>
          {/* <div className="w-fit mx-auto grid grid-cols-1 md:grid-cols-2 gap-[43px]">
            {serviceItem.map(({ id, link, bgImage, title, paragraph }) => (
              <div key={id} className="max-w-[479px]">
                <div
                  style={{
                    backgroundImage: `url(${bgImage})`,
                    height: "442px",
                    backgroundPosition: "right",
                    borderRadius: "8px",
                  }}
                >
                  <div className="flex flex-col  p-4 lg:p-8">
                    <h4
                      className={`pt-24 font-bold lg:text-xl text-lg ${
                        id === 3 ? "min-h-[152px] text-white" : "text-[#373737]"
                      }`}
                    >
                      {title}
                    </h4>

                    <p
                      className={`pt-[40px] ${
                        id === 3 ? "text-white" : "text-[#747171]"
                      }`}
                    >
                      {paragraph}
                    </p>

                    <Link
                      to={link}
                      className={`inline-flex items-center pt-6  text-sm font-medium text-center ${
                        id === 3 ? "text-white" : "text-[#2D47A2]"
                      }`}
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
            ))}
          </div> */}

          {/* <div className="hidden lg:block">
            <ServiceCarousel />
          </div> */}
        </div>
      </section>
      {/* <div className="lg:hidden pb-16 ">
        <MobileServiceCarousel />
      </div> */}
    </>
  );
}

export default OurServices;
