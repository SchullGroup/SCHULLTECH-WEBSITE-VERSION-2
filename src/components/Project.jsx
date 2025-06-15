import React from "react";
import { BsDot } from "react-icons/bs";
import { NavLink } from "react-router-dom";

export default function Project({ name, img, text, link, bgcolor }) {
  return (
    <div>
      <div
        style={{ background: `${bgcolor}` }}
        className="lg:h-[516px] w-full rounded-[20px] grid place-items-center p-10"
      >
        <NavLink
          to={link}
          className="lg:h-[405px] lg:w-[507px] rounded-[20px] overflow-hidden hover:shadow-[0px_4px_30px_0px_rgba(0,0,0,0.75)] transition-all duration-300 ease-linear cursor-pointer"
        >
          <img
            className="w-full h-full object-cover object-left-top"
            src={img}
            alt={name}
          />
        </NavLink>
      </div>
      <div className="px-5 flex lg:items-center justify-between mt-6">
        <div className="flex lg:flex-row flex-col lg:items-center">
          <p className="text-black font-bold">{name}</p>
          <BsDot className="hidden lg:block" color="#3AB67A" size={50} />
          <p className="text-sm lg:text-base">{text}</p>
        </div>
        <NavLink
          to={link}
          className="w-[128px] h-[50px] grid place-items-center border border-[#000000C7] text-xs rounded-[9px]"
        >
          Learn more
        </NavLink>
      </div>
    </div>
  );
}
