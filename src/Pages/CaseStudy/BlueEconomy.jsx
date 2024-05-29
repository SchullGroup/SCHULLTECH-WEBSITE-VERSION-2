import BlueEconomyScreen from "../../assets/blue-economy-screen.png";
import BlueEconomyApp from "../../assets/blue-economy-app.png";
import BlueEconomyMac from "../../assets/blue-economy-mac.png";
import LinkOutIcon from "../../assets/link-out.svg";

const BlueEconomy = () => {
  return (
    <div className="py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-4 mx-5 md:mx-10 lg:mx-20">
        <div className="flex flex-col space-y-4">
          <h2 className="font-semibold text-2xl md:text-[2.5rem] leading-tight lg:text-[4rem]">
            Blue Economy Investment Portal
          </h2>
          <p className="md:text-2xl">Government Tech</p>
        </div>
        <img
          src={BlueEconomyScreen}
          alt="geans edge on screen"
          className="lg:mt-[-4rem]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 lg:gap-x-12 mt-4 md:mt-28 mx-5 md:mx-10 lg:mx-20">
        <h3 className="font-medium text-2xl md:text-[2rem] col-span-1">
          Project Overview
        </h3>
        <p className="col-span-2">
          Blue Economy Investment portal is a digital platform created for
          citizens & individuals to gain an overview of the diverse investment
          opportunities available in Nigeria's marine and blue economy. From
          fisheries and aquaculture to maritime infrastructure, explore sectors
          ripe for investment.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 mt-16 lg:mt-28 mx-5 md:mx-10 lg:mx-20">
        <h3 className="font-medium text-2xl md:text-[2rem] col-span-1">
          The Challenge
        </h3>
        <p className="col-span-2">
          Many citizens and potential investors lack awareness of the diverse
          investment opportunities within Nigeria's Blue Economy. Existing
          sectors like fisheries, aquaculture, and maritime transport are not
          well understood from an investment perspective. There is also a
          problem of scattered and fragmented information across various sources
          makes it difficult for individuals to research and compare investment
          options in the Blue Economy.
        </p>
      </div>

      <div className="bg-[#008753] my-24 py-5 md:py-24  flex justify-center">
        <img
          src={BlueEconomyApp}
          className="w-[90%] md:w-[70%]"
          alt="app snapshot"
        />
      </div>

      <a
        href="https://fmmbe.gov.ng/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-[180px] mx-auto px-[18px] py-[8px] flex justify-evenly bg-[#03228F] text-white rounded-[8px]"
      >
        Launch Website <img src={LinkOutIcon} alt="open in new tab" />
      </a>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 my-24 mx-5 md:mx-10 lg:mx-20">
        <div className="flex flex-col px-4 text-[#373737]">
          <h1 className="lg:text-[2rem] text-2xl font-semibold">
            Targeted Audience
          </h1>
          <p className="pt-4 mb-[72px] lg:mb-[37px]">
            This portal is for Nigerians interested in learning more about and
            potentially investing in the Blue Economy. This could encompass
            individuals with some savings or looking for alternative investment
            opportunities beyond traditional options, and experienced investors
            seeking new ventures or those with a specific interest in the marine
            and ocean resource sector.
          </p>

          <h3 className="lg:text-[2rem] text-2xl lg:mb-[18px] font-semibold">
            Solutions
          </h3>
          <p>
            The portal offers detailed information on each sector within the
            Blue Economy, explaining its investment potential, growth prospects,
            and relevant data. This empowers users to make informed investment.
            There is also access to clear information on regulations, investment
            processes, and potential risks associated with different Blue
            Economy investment options. This reduces uncertainty and encourages
            investment participation.
          </p>
        </div>
        <img
          src={BlueEconomyMac}
          alt="Blue Economy on screen"
          className="max-h-[367px] w-full"
        />
      </div>
    </div>
  );
};

export default BlueEconomy;
