import HeroImage from "../../assets/snitchit-ipad-img.png";
import Iphone1 from "../../assets/snitchIT-iphone-img.png";
import Iphone2 from "../../assets/snitchIT-iphone-img-2.png";
import SafetyIcon from "../../assets/safety-icon.svg";
import AlertIcon from "../../assets/alert-icon.svg";
import MapIcon from "../../assets/map-icon.svg";
import LocationIcon from "../../assets/location-icon.svg";
import LinkOutIcon from "../../assets/link-out.svg";
import Iphone3 from "../../assets/snitchIT-iphone-img-4.png";
import AppStore from "../../assets/AppleStore-white.svg";
import PlayStore from "../../assets/GooglePlay-white.svg";

const SnitchIT = () => {
  const features = [
    {
      icon: SafetyIcon,
      text: "Real time reports of traffic, accidents, fire incidents, robbery in your community.",
    },
    {
      icon: AlertIcon,
      text: "Send SOS alert to your loved ones incase of an emergency and nearby users of the app.",
    },
    {
      icon: MapIcon,
      text: "Access to maps, events and business nearby.",
    },
    {
      icon: LocationIcon,
      text: "Share your journey with family and friends.",
    },
  ];

  const solution = [
    "Immediate Emergency Reporting",
    "Real-time Traffic Updates",
    "Community Event Reporting",
    "Promotion of open access principles",
    "Support for Local Initiatives",
  ];
  return (
    <>
      <section className="">
        <header className="px-4 mx-auto max-w-[1040px] md:flex items-center justify-between">
          <div className="text-[#373737]">
            <h3 className="text-[24px] lg:text-[64px] font-semibold mb-[8px] lg:mb-0">
              SnitchIT
            </h3>
            <p className="text-[14px] lg:text-[24px] min-w-[238px]">
              Social Responsibility App
            </p>
          </div>
          <img
            src={HeroImage}
            alt=""
            className="h-[195px] w-[233px] md:h-[510px] md:w-[610px] lg:h-[610px] lg:w-[730px]"
          />
        </header>
        <div className="md:flex gap-x-[50px] w-fit mx-auto px-4">
          <div className="mb-[50px]">
            <h3 className="text-[32px] mb-[16px]">Project Overview</h3>
            <p className="max-w-[507px]">
              SnitchIT is a revolutionary community-based social responsibility
              app designed to empower individuals to report and respond to
              emergencies, traffic situations, events, and businesses in their
              vicinity. This innovative platform harnesses the collective power
              of its users to create a safer, more informed, and connected
              community.It leverages on technology to deliver real-time alerts
              and notifications to nearby users based on reported incidents,
              fostering a collective response and awareness. Through its
              innovative approach to social responsibility, the app empowers
              individuals to play an active role in creating a safer and more
              responsive community.
            </p>
          </div>
          <div className="max-w-[477px]">
            <h3 className="text-[32px] mb-[16px]">The Challenge</h3>
            <p className="mb-[90px] xl:mb-[140px]">
              There is an imperative need for a unified and efficient system to
              address emergencies, disseminate critical information about
              traffic situations, local events, and businesses, there arises a
              necessity for a community-based social responsibility app like
              SnitchIT. This platform is designed to bridge the gap between
              individuals and their immediate surroundings, empowering them to
              report and respond swiftly to emergencies, share real-time traffic
              updates, contribute to local event awareness, and support
              businesses within their vicinity. The need for a cohesive and
              accessible tool that harnesses the collective awareness and
              engagement of a community is evident, aiming to create a safer,
              well-informed, and interconnected environment for all.
            </p>
          </div>
        </div>
        <div className="bg-[#C22144] w-full rounded-[20px] max-w-[1120px] lg:h-[557px] mx-auto md:flex flex-row-reverse justify-between lg:justify-evenly">
          <div className="flex justify-center relative bottom-[30px] lg:bottom-[70px]">
            <img
              src={Iphone1}
              alt=""
              className="h-[213px] lg:h-[466px] w-[105px] lg:w-[230px] mr-[14px]"
            />
            <img
              src={Iphone2}
              alt=""
              className="h-[213px] lg:h-[466px] w-[105px] lg:w-[230px] relative top-[50px] lg:top-[120px]"
            />
          </div>
          <div className="text-white mx-[20px] pb-[63px]">
            <h4 className="text-[20px] font-semibold pt-[32px]">
              Core Features of SnitchIT
            </h4>
            <p className="max-w-[407px] mb-[20px]">
              The App provides users with quite a number of safety features
              which includes:
            </p>
            {features.map((feature) => (
              <div className="flex gap-x-[13px] max-w-[419px] border border-white rounded-lg mb-[13px] p-[13px]">
                <img src={feature.icon} alt="" className="" />
                <p className="">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
        {/* <div className="">
          <a
            href=""
            className="w-[180px] mx-auto my-[24px] px-[18px] py-[8px] flex justify-evenly bg-[#03228F] text-white rounded-[8px]">
            Launch Website <img src={LinkOutIcon} alt="open in new tab" />
          </a>
        </div> */}

        <div className="text-[#373737] px-[5vw] lg:px-[8vw] mt-[70px]">
          <h3 className="text-[24px] lg:text-[32px] mb-[16px] font-semibold">
            Targeted Audience
          </h3>
          <p className="max-w-[695px] mb-[40px]">
            Residents and individuals residing in specific neighbourhoods or
            localities interested in contributing to the safety and awareness of
            their immediate surroundings. And sharing with others the delights
            of their community
          </p>
          <h3 className="text-[24px] lg:text-[32px] mb-[16px] font-semibold">
            Solution
          </h3>
          <ul className="">
            {solution.map((item) => (
              <li className="list-disc list-inside">{item}</li>
            ))}
          </ul>
        </div>

        <div className="bg-[#C22144] text-white rounded-[20px] max-h-[435px] max-w-[1120px] px-[30px] pt-[40px] lg:pt-[100px] pb-[35px] mx-auto mt-[100px] mb-[80px] md:flex md:justify-between">
          <div className="max-w-[465px] mx-auto">
            <h3 className="text-[24px] text-center md:mb-[16px] md:text-left md:font-bold">
              Devise a new way to be safe and become socially responsible with
              SnitchIT.
            </h3>
            <p className="hidden md:block text-left mb-[32px]">
              Download the App for free today. Available on Google play Store
              and Apple Play Store.
            </p>
            <div className="hidden md:flex gap-[16px] justify-center md:justify-start">
              <img src={PlayStore} alt="" className="" />
              <img src={AppStore} alt="" className="" />
            </div>
          </div>
          <img
            src={Iphone3}
            alt=""
            className="mx-auto lg:h-[527px] lg:relative lg:bottom-[150px] lg:left-[60px]"
          />
          {/*  */}
          <p className="text-center mb-[30px] md:hidden">
            Download the App for free today. Available on Google play Store and
            Apple Play Store.
          </p>
          <div className="flex gap-[16px] justify-center md:hidden">
            <img src={PlayStore} alt="" className="" />
            <img src={AppStore} alt="" className="" />
          </div>
        </div>
      </section>
    </>
  );
};

export default SnitchIT;
