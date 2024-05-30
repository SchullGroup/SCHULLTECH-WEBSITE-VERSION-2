import GeansEdgeScreen from "../../assets/geansedge-screen.png";
import GeansEdgeApp from "../../assets/geanedge-app.png";
import GeansEdgeMac from "../../assets/geansedge-mac.png";
import LinkOutIcon from "../../assets/link-out.svg";

const GeansEdge = () => {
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
          src={GeansEdgeScreen}
          alt="geans edge on screen"
          className="lg:mt-[-4rem]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 mx-5 md:mx-10 lg:mx-20 my-10">
        <div className="flex flex-col space-y-4">
          <h3 className="font-semibold text-2xl md:text-[2rem]">
            The Challenge
          </h3>
          <p>
            The need for a comprehensive and effective online learning platform
            is expanding, which is why Schull LMS—a strong learning management
            system created through Schull.io—is necessary. This platform
            responds to the growing need for digital learning environments in
            order to address the changing nature of education.
          </p>
          <p>
            Geans Edge LMS enables smooth, interesting, and productive online
            learning experiences in response to the shortcomings of conventional
            educational institutions and the growth of distant and online
            learning. It becomes apparent that a user-friendly interface and a
            wide range of functionality are essential.
          </p>
        </div>
        <div className="flex flex-col space-y-4">
          <h3 className="font-semibold text-2xl md:text-[2rem]">
            Project Overview
          </h3>
          <p>
            Geans Edge LMS a robustly crafted to revolutionize the landscape of
            digital education. Tailored for educational institutions, it serves
            as an all-encompassing platform aimed at facilitating seamless
            online learning experiences, fostering engagement, and empowering
            institutions to deliver, manage, and elevate their digital learning
            environments.
          </p>
        </div>
      </div>

      <div className="bg-[#ED3436] my-24 py-5 md:py-24 flex justify-center">
        <img
          src={GeansEdgeApp}
          alt="app snapshot"
          className="w-[90%] md:w-[70%]"
        />
      </div>

      <a
        href="https://lms.geansedge.com"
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
            The LMS will serve as a perfect training executor for schools,
            colleges and vocational training centers, Independent and Corporate
            Training Departments looking to implement or enhance their online
            education offerings.
          </p>

          <h3 className="lg:text-[2rem] text-2xl lg:mb-[18px] font-semibold">
            Solution
          </h3>
          <ul className="list-disc list-inside">
            <li>Seamless Course Delivery</li>
            <li>Comprehensive Learning Tools</li>
            <li>Flexible Content Management</li>
            <li>Assessment and Progress Tracking</li>
            <li>Engagement and Collaboration Features</li>
          </ul>
        </div>
        <img
          src={GeansEdgeMac}
          alt="Geans Edge on screen"
          className="max-h-[367px] w-full"
        />
      </div>
    </div>
  );
};

export default GeansEdge;
