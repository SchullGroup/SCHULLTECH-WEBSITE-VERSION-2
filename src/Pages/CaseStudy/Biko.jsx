import React from 'react';
import BikoScreen from '../../assets/biko-screen.svg';
import WebLaunchIcon from '../../assets/Vector1.svg';
import BikoVideo from '../../assets/biko-homepage.png';
import ContactUs from '../../components/ContactMobile';

function Biko() {
  return (
    <>
      <section className="w-full py-16 ">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid md:grid-cols-3">
            <div className="flex flex-col justify-center px-4  md:pl-32 ">
              <h1 className="text-[#E80976] md:text-4xl text-3xl font-bold ">
                Biko
              </h1>
              <p className="text-[#373737] text-lg font-semibold pt-2 ">
                Health App
              </p>
            </div>
            <div className="col-span-2">
              <img className="" src={BikoScreen} alt="shull.io" />
            </div>
          </div>

          <div className="py-24 grid md:grid-cols-3 px-4">
            <div className="flex flex-col justify-center">
              <h1 className="text-[#373737] lg:text-3xl  text-2xl font-bold">
                The Challenge
              </h1>
            </div>
            <div className="col-span-2 text-[#373737] pt-4">
              <p>
                The Scale of maternal mortality in Nigeria has become so
                alarming that urgent calls systems to fashion out a blueprint
                that will attenuate this pressing challenge has brought about
                the Solution Biko brings. “The cases of maternal mortality can
                be attributed to not being able to reach the hospital. If you
                add those who reached the hospital and are not attending because
                of a deposit, they are going to be between 30 to 40 per cent.
                Nigeria has about 512 maternal mortalities per 100,000 births
                now, that’s about the worst in the world.
              </p>
              <br />
              <p>
                Biko is a safe space that gives visibility to pregnant women who
                are financially vulnerable. With Biko, they will have access to
                financial support, and adequate information before, during and
                after birth, which will lead to a direct and measurable
                improvement in maternal and neonatal health outcomes. Biko’s
                mission is to connect financially vulnerable expectant mothers
                to sponsors and donors who are willing to support life-saving
                health services and improve maternal and neonatal health.
              </p>
              {/* <br />
              <br /> */}
              {/* <a
                className="inline-flex items-center font-semibold"
                href="https://mybiko.com/"
                target="_blank"
              >
                <p>Launch website</p>
                <img className="pl-2" src={WebLaunchIcon} alt="schull.io" />
              </a> */}
            </div>
          </div>
        </div>

        <div className="bg-[#E80976] py-16">
          <div className="max-w-[900px] px-4 mx-auto">
            <img src={BikoVideo} alt="schull.io" />
          </div>
        </div>

        <div className="max-w-[1280px] px-4 mx-auto py-24">
          <h1 className="text-[#747171] lg:text-3xl  text-2xl font-bold">
            Targeted Audience
          </h1>
          <p className="pt-4 text-[#747171] md:w-[65%]">
            Biko’s connects financially vulnerable expectant mothers to sponsors
            and donors who are willing to support life-saving health services
            and improve maternal and neonatal health.
          </p>
        </div>

        <ContactUs />
      </section>
    </>
  );
}

export default Biko;
