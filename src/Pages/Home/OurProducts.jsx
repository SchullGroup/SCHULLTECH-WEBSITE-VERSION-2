import React, { useRef, useLayoutEffect, useEffect } from 'react';
import { Link } from 'react-router-dom';
import iPadHand from '../../assets/image5.png';
import Biko from '../../assets/IpadScreen.png';
import Schull from '../../assets/IpadScreen-2.png';
import Bank from '../../assets/IpadScreen-3.png';
import Cloud from '../../assets/IpadScreen-4.png';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import MobileAnimation from '../../components/MobileAnimation';
import { handleRefresh } from '../../RefreshPage';

gsap.registerPlugin(ScrollTrigger);

function OurProducts() {
  const panels = useRef([]);
  const panelsContainer = useRef();

  const createPanelsRefs = (panel, index) => {
    panels.current[index] = panel;
  };

  useLayoutEffect(() => {
    const totalPanels = panels.current.length;

    gsap.to(panels.current, {
      xPercent: -100 * (totalPanels - 1),
      ease: 'none',
      scrollTrigger: {
        trigger: panelsContainer.current,
        pin: true,
        scrub: 1,
        snap: 1 / (totalPanels - 1),
        // base vertical scrolling on how wide the container is so it feels more natural.
        end: () => '+=' + panelsContainer.current.offsetWidth,
      },
    });
  }, []);

  return (
    <>
      <section className="w-full py-16 lg:py-28 px-4">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="text-[#373737] font-bold lg:text-3xl text-2xl">
            Our Product
          </h2>
          <p className="text-[#373737] pt-4 lg:w-[50%]">
            Our multilingual, interdisciplinary team works with various entities
            to deliver star ratings, provide digital solutions and identify gaps
            in business operations. We assess each organization to provide and
            implement tailored solutions that meet their needs to optimize
            quality of care.
          </p>
        </div>
      </section>
      <div
        className="xl:flex flex-nowrap h-[100vh] w-[400%] hidden"
        ref={panelsContainer}
      >
        {/* BIKO */}
        <section
          className="mx-auto grid md:grid-cols-2 panel"
          ref={(e) => createPanelsRefs(e, 0)}
        >
          <div className="px-4 md:px-20 flex flex-col justify-center">
            <Link onClick={handleRefresh} to={'/biko-beta'}>
              <h1 className="text-[#E80976] lg:text-4xl  text-2xl font-bold">
                Biko Beta
              </h1>
              <p className="text-[#373737] lg:text-lg font-semibold pt-2 ">
                Health App
              </p>
              <p className="text-[#373737] pt-3 ">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magna
                aliquam erat volutpat. Ut wisi enim ad minim veniam, quis
                nostrud exerci tation ullamcorper suscipit lobortis nisl ut
                aliquip ex ea commodo consequat.
              </p>
            </Link>
          </div>

          <div
            className="hidden md:block"
            style={{
              backgroundImage: `url(${iPadHand})`,
              height: '785px',
              backgroundRepeat: 'no-repeat',
              // backgroundSize: 'cover',
              width: '100%',
            }}
          >
            <img className="relative top-36 left-8" src={Biko} alt="biko" />
          </div>
        </section>

        {/* SCHULL.IO */}
        <section
          className="mx-auto grid md:grid-cols-2 panel"
          ref={(e) => createPanelsRefs(e, 1)}
        >
          <div className="px-4 md:px-20 flex flex-col justify-center">
            <Link onClick={handleRefresh} to={'/schull-io'}>
              <h1 className="text-[#FFCC00] lg:text-4xl text-2xl font-bold pt-8 md:pt-0">
                Schull.io
              </h1>
              <p className="text-[#373737] lg:text-lg font-semibold pt-2 ">
                Edu-Tech
              </p>
              <p className="text-[#373737] pt-3 ">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magna
                aliquam erat volutpat. Ut wisi enim ad minim veniam, quis
                nostrud exerci tation ullamcorper suscipit lobortis nisl ut
                aliquip ex ea commodo consequat.
              </p>
            </Link>
          </div>
          <div
            className="hidden md:block"
            style={{
              backgroundImage: `url(${iPadHand})`,
              height: '785px',
              backgroundRepeat: 'no-repeat',
              // backgroundSize: 'cover',
              width: '100%',
            }}
          >
            <img
              className="relative top-36 left-8"
              src={Schull}
              alt="schull.io"
            />
          </div>
        </section>

        {/* BANKS.LA */}
        <section
          className="mx-auto grid md:grid-cols-2 panel"
          ref={(e) => createPanelsRefs(e, 2)}
        >
          <div className="px-4 md:px-20 flex flex-col justify-center">
            <Link onClick={handleRefresh} to={'/banksla'}>
              <h1 className="text-[#F04D22] lg:text-4xl text-2xl font-bold pt-8 md:pt-0">
                Banks.LA
              </h1>
              <p className="text-[#373737] lg:text-lg font-semibold pt-2 ">
                Real Estate
              </p>
              <p className="text-[#373737]  pt-3 ">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magna
                aliquam erat volutpat. Ut wisi enim ad minim veniam, quis
                nostrud exerci tation ullamcorper suscipit lobortis nisl ut
                aliquip ex ea commodo consequat.
              </p>
            </Link>
          </div>
          <div
            className="hidden md:block"
            style={{
              backgroundImage: `url(${iPadHand})`,
              height: '785px',
              backgroundRepeat: 'no-repeat',
              // backgroundSize: 'cover',
              width: '100%',
            }}
          >
            <img className="relative top-36 left-8" src={Bank} alt="banks.la" />
          </div>
        </section>

        {/* CLOUD PADDIE */}
        <section
          className="mx-auto grid md:grid-cols-2 panel"
          ref={(e) => createPanelsRefs(e, 3)}
        >
          <div className="px-4 md:px-20 flex flex-col justify-center">
            <Link onClick={handleRefresh} to={'/cloud-paddie'}>
              <h1 className="text-[#6698FF] lg:text-4xl text-2xl font-bold pt-8 md:pt-0">
                Cloud Paddie
              </h1>
              <p className="text-[#373737] lg:text-lg font-semibold pt-2 ">
                Cloud Community
              </p>
              <p className="text-[#373737] pt-3 ">
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                diam nonummy nibh euismod tincidunt ut laoreet dolore magna
                aliquam erat volutpat. Ut wisi enim ad minim veniam, quis
                nostrud exerci tation ullamcorper suscipit lobortis nisl ut
                aliquip ex ea commodo consequat.
              </p>
            </Link>
          </div>
          <div
            className="hidden md:block"
            style={{
              backgroundImage: `url(${iPadHand})`,
              height: '785px',
              backgroundRepeat: 'no-repeat',
              // backgroundSize: 'cover',
              width: '100%',
            }}
          >
            <img className="relative top-36 left-8" src={Cloud} alt="cloud" />
          </div>
        </section>
      </div>

      <div className="xl:hidden">
        <MobileAnimation />
      </div>
    </>
  );
}

export default OurProducts;
