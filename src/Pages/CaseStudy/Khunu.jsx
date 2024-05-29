import KhunuScreen from "../../assets/khunu-screen.png";
import KhunuOverview from "../../assets/khunu-overview.png";
import KhunuVideo from "../../assets/khunu-video.png";
import KhunuTablet from "../../assets/khunu-tablet.png";
import LinkOutIcon from "../../assets/link-out.svg";

const Khunu = () => {
  return (
    <>
      <section className="w-full py-16 text-[#373737] overflow-x-hidden">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid md:grid-cols-3">
            <div className="flex flex-col justify-center px-4  md:pl-32 ">
              <h1 className="lg:text-8xl md:text-4xl text-3xl font-bold ">
                Kuhnu
              </h1>
              <p className="text-[#373737] text-lg font-semibold pt-2 ">
                Research Library
              </p>
            </div>
            <div className="col-span-2">
              <img className="lg:ml-20 " src={KhunuScreen} alt="shull.io" />
            </div>
          </div>

          <div className="px-[10px] md:flex items-center justify-evenly gap-x-[20px] mt-[77px]">
            <img
              src={KhunuOverview}
              alt=""
              className="hidden lg:block max-w-[471px]"
            />
            <div className="max-w-[600px]">
              <div className="">
                <h3 className="text-[24px] md:text-[32px] font-medium md:font-semibold lg:mb-2">
                  Project Overview
                </h3>
                <p className="">
                  Kuhnu is an ambitious initiative aimed at revolutionizing the
                  landscape of academic research by offering a comprehensive and
                  user-centric digital library. With a primary focus on
                  providing an extensive collection of academic materials, Kuhnu
                  aspires to create a seamless and highly productive environment
                  tailored for scholars, students, and researchers globally. It
                  curates a comprehensive collection of academic materials
                  meticulously gathered from across disciplines, eras, and
                  continents. Whether you seek rare manuscripts, peer-reviewed
                  journals, historical documents, or cutting-edge research
                  papers, Kuhnu's expansive repository ensures that no knowledge
                  remains out of reach. <br />
                  <br />
                  This online platform serves as a comprehensive repository of
                  scholarly resources, fostering a seamless and efficient
                  environment for researchers, students, and educators.
                </p>
                <img
                  src={KhunuOverview}
                  alt=""
                  className="w-[488px] mx-auto md:hidden mt-10"
                />
              </div>
            </div>
          </div>
          <div className="mt-[60px] px-4">
            <h3 className="text-[24px] md:text-[32px] font-medium md:font-semibold  lg:mb-2">
              The Challenge
            </h3>
            <p className="">
              In recognizing the fragmented landscape of academic resources, the
              need arises for a comprehensive digital research library that
              consolidates a vast collection of scholarly materials, seamlessly
              accessible and tailored to the diverse needs of scholars,
              students, and researchers. This platform must transcend
              traditional limitations, fostering an environment that is both
              user-friendly and highly productive, thereby empowering academic
              pursuits while facilitating collaborative exploration and
              interdisciplinary learning. <br /> Kuhnu aims to revolutionize the
              way information is accessed, organized and shared within the
              academic and research community.
            </p>
          </div>
        </div>

        <div className="bg-[#FFF3F3] mt-[60px] lg:mt-[197px] py-16">
          <div className="max-w-[900px] px-4 mx-auto">
            <img src={KhunuVideo} alt="schull.io" />
          </div>
        </div>

        <div className="mt-10">
          <a
            href="https://khunu.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-[180px] mx-auto my-[24px] px-[18px] py-[8px] flex justify-evenly bg-[#03228F] text-white rounded-[8px]"
          >
            Launch Website <img src={LinkOutIcon} alt="open in new tab" />
          </a>
        </div>

        <div className="md:flex items-center justify-around">
          <div className="max-w-[680px] lg:w-[680px] py-24">
            <div className="max-w-[1280px] px-4 pb-[63px] mx-auto">
              <h1 className="text-[#747171] lg:text-3xl  text-2xl font-bold">
                Targeted Audience
              </h1>
              <p className="pt-4 text-[#747171] md:w-[65%]">
                This online platform will function as a comprehensive archive of
                academic materials, creating a simple yet efficient environment
                for researchers, students, and educators.
              </p>
            </div>
            <div className="max-w-[1280px] px-4 mx-auto">
              <h1 className="text-[#747171] lg:text-3xl  text-2xl font-bold">
                Solution
              </h1>
              <ul className="list-disc pl-4 pt-4 text-[#747171]">
                <li>Increased accessibility to scholarly resources.</li>
                <li>
                  Enhanced collaboration and knowledge sharing within the
                  research community.
                </li>
                <li>Improvement in research productivity and quality.</li>
                <li>Promotion of open access principles.</li>
                <li>
                  Greater visibility for academic institutions and their
                  research contributions.
                </li>
              </ul>
            </div>
          </div>
          <img src={KhunuTablet} alt="" className="h-[240px] w-[367px] px-4" />
        </div>
      </section>
    </>
  );
};

export default Khunu;
