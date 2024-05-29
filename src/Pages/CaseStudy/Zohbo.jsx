import ZohboScreen from "../../assets/zohbo-screen.png";
import ZohboApp from "../../assets/zohbo-app.png";
import ZohboIphone from "../../assets/zohbo-iphone.png";

const Zohbo = () => {
  return (
    <div className="py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 mx-5 md:mx-10 lg:mx-20">
        <div className="flex flex-col space-y-4">
          <h2 className="font-semibold text-2xl md:text-[2.5rem] lg:text-[4rem]">
            Geans Edge
          </h2>
          <p className="md:text-2xl">Edu-Tech</p>
        </div>
        <img
          src={ZohboScreen}
          alt="geans edge on screen"
          className="lg:mt-[-4rem]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 lg:gap-x-12 mt-4 md:mt-28 mx-5 md:mx-10 lg:mx-20">
        <h3 className="font-medium text-2xl md:text-[2rem] col-span-1">
          Project Overview
        </h3>
        <p className="col-span-2">
          Zohbo is a digital and business bank for US immigrants. Migrating to
          the US for school, work, or business? Zohbo gives you a USD account
          that will seamlessly support your banking needs on arrival at the US.{" "}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 mt-16 lg:mt-28 mx-5 md:mx-10 lg:mx-20">
        <h3 className="font-medium text-2xl md:text-[2rem] col-span-1">
          The Challenge
        </h3>
        <p className="col-span-2">
          US immigrants, particularly those arriving for school, work, or
          business ventures, face a complex and often frustrating banking
          experience upon arrival. Traditional banks require extensive
          documentation, have limited international support, and can impose high
          fees on new accounts. This lack of accessible and easy-to-use banking
          solutions can create significant financial hurdles for immigrants
          settling into a new life in the US.
        </p>
      </div>

      <div className="bg-[#550CE2] my-24 py-5 md:py-24  flex justify-center">
        <img src={ZohboApp} className="w-[90%] md:w-[70%]" alt="app snapshot" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-y-16 my-24 mx-5 md:mx-10 lg:mx-20">
        <div className="flex flex-col px-4 text-[#373737]">
          <h1 className="lg:text-[2rem] text-2xl font-semibold">
            Targeted Audience
          </h1>
          <p className="pt-4 mb-[72px] lg:mb-[37px]">
            Zohbo is for students, workers, entrepreneurs who are immigrants in
            the US, may be unfamiliar with the US banking system and its
            regulations and might require services like international money
            transfers.
          </p>

          <h3 className="lg:text-[2rem] text-2xl lg:mb-[18px] font-semibold">
            Solutions
          </h3>
          <p>
            Zohbo acts as a one-stop solution for US immigrants' banking needs,
            offering a user-friendly platform, simplified account opening,
            potentially lower fees, and features that cater to their specific
            circumstances.
          </p>
        </div>
        <img
          src={ZohboIphone}
          alt="zohbo on screen"
          className="max-h-[367px] w-full"
        />
      </div>
    </div>
  );
};

export default Zohbo;
