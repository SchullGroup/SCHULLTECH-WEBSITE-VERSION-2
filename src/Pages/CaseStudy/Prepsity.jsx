import PrepsityScreen from "../../assets/prepsity-screen.png";
import PrepsityStudents from "../../assets/prepsity-students.png";
import LinkOutIcon from "../../assets/link-out.svg";
import PrepsityMac from "../../assets/prepsity-mac.png";
import PrepsityApp from "../../assets/prepsity-app.png";

const Prepsity = () => {
  return (
    <div className="py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 mx-5 md:mx-10 lg:mx-20">
        <div className="flex flex-col">
          <h2 className="font-semibold text-2xl md:text-[4rem]">Prepsity</h2>
          <p className="md:text-2xl mt-4">Edu-Tech</p>
          <div className="mt-24 hidden md:block">
            <h3 className="font-semibold  text-[2rem]">Project Overview</h3>
            <p>
              Prepsity LMS (Udemy for Africa) stands as a robust Learning
              Management System meticulously crafted to revolutionize the
              landscape of online learning. Tailored for educators, creators,
              coaches, and learners, our platform offers a positive and
              intuitive interface that transforms the learning experience.
            </p>
          </div>
        </div>

        <img
          src={PrepsityScreen}
          alt="prepsity on device"
          className="lg:mt-[-4rem]"
        />

        <div className="mt-11 md:hidden">
          <h3 className="font-semibold text-2xl">Project Overview</h3>
          <p>
            Prepsity LMS (Udemy for Africa) stands as a robust Learning
            Management System meticulously crafted to revolutionize the
            landscape of online learning. Tailored for educators, creators,
            coaches, and learners, our platform offers a positive and intuitive
            interface that transforms the learning experience.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-11 gap-x-10 gap-y-14 mx-5 md:mx-10 lg:mx-20 my-24">
        <img
          src={PrepsityStudents}
          alt="students watching course"
          className="col-span-6 md:col-span-5"
        />
        <div className="flex flex-col col-span-6">
          <p className="font-medium text-2xl md:text-[2rem]">The Challenge</p>
          <p>
            The traditional education system can be expensive, time-consuming,
            and inflexible. This creates a barrier for many individuals who want
            to develop new skills or update their existing knowledge to stay
            relevant in the job market or pursue personal interests. The goal
            of  Prepsity Learning Management System (LMS) is to enable smooth,
            interesting, and flexible online learning experiences in response to
            the shortcomings of conventional educational institutions and the
            growth of distant and online learning. It becomes apparent that a
            user-friendly interface and a wide range of functionality are
            essential.
          </p>
        </div>
      </div>

      <div className="bg-[#F47820] my-24 py-5 md:py-24  flex justify-center">
        <img
          src={PrepsityApp}
          className="w-[90%] md:w-[70%]"
          alt="app snapshot"
        />
      </div>

      {/* <a
        href="https://prepsity.com/"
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
            The LMS will serve as a perfect training executor for schools,
            colleges and vocational training centers, Independent and Corporate
            Training Departments looking to implement or enhance their online
            education offerings.
          </p>

          <h3 className="lg:text-[2rem] text-2xl lg:mb-[18px] font-semibold">
            Solution
          </h3>
          <ul className="list-disc list-inside">
            <li>Seamless Course Creation Flexible</li>
            <li>Learning format An extensive course</li>
            <li>Library Self-paced learning Comprehensive</li>
            <li>Learning Tools</li>
          </ul>
        </div>
        <img
          src={PrepsityMac}
          alt="prepsity on screen"
          className="max-h-[367px] w-full"
        />
      </div>
    </div>
  );
};

export default Prepsity;
