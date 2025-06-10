import BikoScreen from "../../assets/biko-screen.svg";
import WebLaunchIcon from "../../assets/Vector1.svg";
import BikoVideo from "../../assets/biko-homepage.png";
import LinkOutIcon from "../../assets/link-out.svg";
import IphoneScreen from "../../assets/iphone-screen-biko.png";
import ContactUs from "../../components/ContactMobile";

function Biko() {
  return (
    <>
      <section className="w-full py-16 text-[#373737]">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid md:grid-cols-3">
            <div className="flex flex-col justify-center px-4  md:pl-32 lg:pl-8">
              <h1 className="lg:text-[80px] md:text-4xl text-3xl font-bold lg:-ml-1">
                Biko Beta
              </h1>
              <p className="text-[#373737] text-lg font-semibold pt-2 ">
                Health App
              </p>
            </div>
            <div className="col-span-2">
              <img className="" src={BikoScreen} alt="shull.io" />
            </div>
          </div>

          <div className="py-24 px-4">
            <div className="max-w-[1138px} lg:flex justify-between gap-x-[40px]">
              <h1 className="text-[#373737] lg:text-3xl  text-2xl font-bold">
                Project Overview
              </h1>
              <p className="max-w-[853px] mb-[40px]">
                Biko is a safe space that gives visibility to pregnant women who
                are financially vulnerable. With Biko, they will have access to
                financial support, and adequate information before, during and
                after birth, which will lead to a direct and measurable
                improvement in maternal and neonatal health outcomes.
              </p>
            </div>
            <div className="max-w-[1138px} lg:flex justify-between gap-x-[40px]">
              <h1 className="text-[#373737] lg:text-3xl text-2xl font-bold">
                The Challenge
              </h1>
              <div className="max-w-[853px]">
                <p className="">
                  The Scale of maternal mortality in Nigeria has become so
                  alarming that urgent calls systems to fashion out a blueprint
                  that will attenuate this pressing challenge has brought about
                  the Solution Biko brings. “The cases of maternal mortality can
                  be attributed to not being able to reach the hospital. If you
                  add those who reached the hospital and are not attending
                  because of a deposit, they are going to be between 30 to 40
                  per cent. Nigeria has about 512 maternal mortalities per
                  100,000 births now, that’s about the worst in the world.
                </p>
                <br />
                <p className="">
                  Biko is a safe space that gives visibility to pregnant women
                  who are financially vulnerable. With Biko, they will have
                  access to financial support, and adequate information before,
                  during and after birth, which will lead to a direct and
                  measurable improvement in maternal and neonatal health
                  outcomes. Biko’s mission is to connect financially vulnerable
                  expectant mothers to sponsors and donors who are willing to
                  support life-saving health services and improve maternal and
                  neonatal health.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#E80976] py-16">
          <div className="max-w-[900px] px-4 mx-auto">
            <img src={BikoVideo} alt="schull.io" />
          </div>
        </div>

        <div className="">
          <a
            href="https://mybiko.com"
            className="w-[180px] mx-auto my-[24px] px-[18px] py-[8px] flex justify-evenly bg-[#03228F] text-white rounded-[8px]"
          >
            Launch Website <img src={LinkOutIcon} alt="open in new tab" />
          </a>
        </div>

        <div className="md:flex items-center justify-around">
          <div className="max-w-[680px] py-24">
            <div className="max-w-[1280px] px-4 pb-[63px] mx-auto">
              <h1 className="text-[#747171] lg:text-3xl  text-2xl font-bold">
                Targeted Audience
              </h1>
              <p className="pt-4 text-[#747171] md:w-[65%]">
                Biko’s connects financially vulnerable expectant mothers to
                sponsors and donors who are willing to support life-saving
                health services and improve maternal and neonatal health.
              </p>
            </div>
            <div className="max-w-[1280px] px-4 mx-auto">
              <h1 className="text-[#747171] lg:text-3xl  text-2xl font-bold">
                Solution
              </h1>
              <p className="pt-4 text-[#747171] md:w-[65%]">
                With the Biko app, you can help thousands of women all over
                Nigeria who cannot afford hospital bills giving them hope,
                health and support during the most stressful time of their
                lives.
              </p>
            </div>
          </div>
          <img src={IphoneScreen} alt="" className="h-[240px] w-[367px]" />
        </div>

        <ContactUs />
      </section>
    </>
  );
}

export default Biko;
