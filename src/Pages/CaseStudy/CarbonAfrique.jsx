import CarbonAfriqueScreen from "../../assets/carbon-afrique-screen.png";
import CarbonAfriqueApp from "../../assets/carbon-afrique-app.png";
import CarbonAfriqueWebsite from "../../assets/carbon-afrique-website.png";
import CarbonAfriqueMac from "../../assets/carbon-afrique-mac.png";
import LinkOutIcon from "../../assets/link-out.svg";

const CarbonAfrique = () => {
  return (
    <div className="py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-4 mx-5 md:mx-10 lg:mx-20">
        <div className="flex flex-col space-y-4">
          <h2 className="font-semibold text-2xl md:text-[2.5rem] leading-tight lg:text-[4rem]">
            Carbon Afrique
          </h2>
          <p className="md:text-2xl">GCarbon Credits Marketplace</p>
        </div>
        <img
          src={CarbonAfriqueScreen}
          alt="Carbon Afrique on screen"
          className="lg:mt-[-4rem]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 lg:gap-x-12 mt-4 md:mt-28 mx-5 md:mx-10 lg:mx-20">
        <h3 className="font-medium text-2xl md:text-[2rem] col-span-1">
          Project Overview
        </h3>
        <p className="col-span-2">
          This platform aims to facilitate the trading of carbon credits,
          empowering African businesses, governments, and individuals to
          participate in the global carbon market.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 mt-16 lg:mt-28 mx-5 md:mx-10 lg:mx-20">
        <h3 className="font-medium text-2xl md:text-[2rem] col-span-1">
          The Challenge
        </h3>
        <p className="col-span-2">
          With climate change posing significant challenges worldwide, carbon
          credits have emerged as a critical tool for mitigating environmental
          impact. However, many African nations face barriers to accessing and
          trading these credits effectively. This platform addresses these
          challenges by providing a seamless, user-friendly interface that
          simplifies the process of buying, selling, and managing carbon
          credits.
        </p>
      </div>

      <div className="bg-[#008753] my-24 py-5 md:py-24  flex flex-col items-center space-y-12 justify-center">
        <img
          src={CarbonAfriqueApp}
          className="w-[90%] md:w-[70%]"
          alt="app snapshot"
        />
        <img
          src={CarbonAfriqueWebsite}
          className="w-[90%] md:w-[70%]"
          alt="website snapshot"
        />
      </div>

      {/* <a
        href=""
        target="_blank"
        rel="noopener noreferrer"
        className="w-[180px] mx-auto px-[18px] py-[8px] flex justify-evenly bg-[#03228F] text-white rounded-[8px]"
      >
        Launch Website <img src={LinkOutIcon} alt="open in new tab" />
      </a> */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 my-24 mx-5 md:mx-10 lg:mx-20">
        <div className="flex flex-col px-4 text-[#373737]">
          <h1 className="lg:text-[2rem] text-2xl font-semibold">
            Targeted Audience
          </h1>
          <p className="pt-4 mb-[72px] lg:mb-[37px]">
            The carbon credit marketplace targets a diverse audience across
            Africa, including businesses from high-emission industries like
            manufacturing and energy, seeking to offset their carbon footprint,
            alongside sustainability-focused corporations and SMEs. It also
            caters to government environmental agencies and policymakers, public
            institutions, farmers, and landowners looking to monetize
            sustainable practices.
          </p>

          <h3 className="lg:text-[2rem] text-2xl lg:mb-[18px] font-semibold">
            Solutions
          </h3>
          <p>
            The solution combines a robust carbon credit marketplace and an
            intuitive dashboard interface tailored for African users,
            facilitating efficient management and trading of carbon credits. The
            marketplace offers an accessible platform for buying and selling
            credits, ensuring transparency through clear transaction processes
            and localized support in languages and currencies. Educational
            resources educate users on carbon credits and sustainability
            practices.
          </p>
        </div>
        <img
          src={CarbonAfriqueMac}
          alt="Carbon Afrique on screen"
          className="max-h-[367px] w-full"
        />
      </div>
    </div>
  );
};

export default CarbonAfrique;
