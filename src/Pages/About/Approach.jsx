import React from 'react';
import Group151 from '../../assets/Group151.svg';
import Group152 from '../../assets/Group152.svg';
import Group153 from '../../assets/Group153.svg';
import Group154 from '../../assets/Group154.svg';
import RevealText from "../../components/anim/RevealText";
import Reveal from "../../components/anim/Reveal";

function Approach() {
  return (
    <>
      <section
        className="w-full px-4 py-8 my-20"
        style={{
          backgroundColor: 'rgba(205, 211, 233, 0.2)',
        }}
      >
        <div className="max-w-[800px] mx-auto pb-8">
          <div className="flex flex-col justify-center  mx-auto pt-8 text-center">
            <RevealText className="font-bold lg:text-4xl text-2xl text-[#03228F]">
              Our Approach
            </RevealText>
            <Reveal as="p" delay={0.15} className="pt-6 text-gray-600 md:w-[70%] mx-auto">
              Schulltech prides itself on being a foundation for technical
              innovation and dedication in every project we execute.
            </Reveal>
          </div>
        </div>

        <Reveal
          stagger={0.15}
          y={80}
          className="max-w-[1280px] mx-auto flex justify-around items-center flex-wrap py-8"
        >
          <img className="mb-16 lg:mt-[20px]" src={Group151} alt="schulltech" />
          <img
            className="mb-16 lg:mt-[-30px]"
            src={Group152}
            alt="schulltech"
          />
          <img
            className="mb-16 lg:mt-[20px] "
            src={Group153}
            alt="schulltech"
          />
          <img
            className="mb-16 lg:mt-[-30px]"
            src={Group154}
            alt="schulltech"
          />
        </Reveal>
      </section>
    </>
  );
}

export default Approach;
