import { Link } from 'react-router-dom';
import ServiceCarousel from '../../components/ServiceCarousel';
import MobileServiceCarousel from '../../components/MobileServiceCarousel';
import { serviceItem } from '../../ourServiceData';

function OurServices() {
  return (
    <>
      <section className="w-full py-16 px-4 bg-[#E3E6F1]">
        <div className="max-w-[1280px] mx-auto">
          <div className="mb-[49px] flex flex-col items-center">
            <h2 className="text-[#373737] font-bold lg:text-3xl text-2xl">
              Our Services
            </h2>
            <p className="text-[#373737] pt-4 text-center md:w-[50%]">
              SchullTech offers services that are tried, tested and trusted .
              Our design build framework provides solutions powered by
              intelligent and seamless technology.
            </p>
          </div>
          <div className="w-fit mx-auto grid grid-cols-1 md:grid-cols-2 gap-[43px]">
            {serviceItem.map(({ id, link, bgImage, title, paragraph }) => (
              <div key={id} className="max-w-[479px]">
                <div
                  style={{
                    backgroundImage: `url(${bgImage})`,
                    height: '442px',
                    backgroundPosition: 'right',
                    borderRadius: '8px',
                  }}>
                  <div className="flex flex-col  p-4 lg:p-8">
                    <h4
                      className={`pt-24 font-bold lg:text-xl text-lg ${
                        id === 3 ? 'min-h-[152px] text-white' : 'text-[#373737]'
                      }`}>
                      {title}
                    </h4>

                    <p
                      className={`pt-[40px] ${
                        id === 3 ? 'text-white' : 'text-[#747171]'
                      }`}>
                      {paragraph}
                    </p>

                    <Link
                      to={link}
                      className={`inline-flex items-center pt-6  text-sm font-medium text-center ${
                        id === 3 ? 'text-white' : 'text-[#2D47A2]'
                      }`}>
                      Learn more
                      <svg
                        aria-hidden="true"
                        className="ml-2 -mr-1 w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                          fillRule="evenodd"
                          d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                          clipRule="evenodd"></path>
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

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
