import prepsity from "../../assets/prepsity-app.png";
import Project from "../../components/Project";
import { projectData } from "./projectdata";

export default function Projects() {
  return (
    <div className="w-full px-4 py-20">
      <div className="max-w-[1280px] mx-auto">
        <div className="lg:w-[719px] mx-auto text-center mb-[81px]">
          <p className="lg:text-[42px] text-[24px] font-semibold text-black lg:leading-[64px]">
            Our Projects
          </p>
          <p className="text-[#373737] mt-[10px]">
            Our team finds operational holes in businesses and provides highly
            regarded digital solutions. Our approach involves evaluating every
            business and offering customized solutions that address their
            requirements while maximizing care quality.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-9">
          {projectData.map((project) => (
            <Project
              key={project.id}
              name={project.name}
              text={project.text}
              bgcolor={project.bgcolor}
              img={project.img}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
