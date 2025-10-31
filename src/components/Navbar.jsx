import React, { useState, useEffect, useRef } from "react";
import { AiOutlineClose, AiOutlineBars } from "react-icons/ai";
import { NavLink } from "react-router-dom";
// import Arrow from "../assets/Vector.svg";
import Logo from "../assets/logo3x.png";
import { motion } from "framer-motion";

function Navbar() {
  const [open, setOpen] = useState(false);

  const toggleNav = () => {
    setOpen(!open);
  };

  let menuRef = useRef();
  useEffect(() => {
    let outsideClick = (e) => {
      if (!menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", outsideClick);

    return () => {
      document.removeEventListener("mousedown", outsideClick);
    };
  });

  const caseStudyDropdown = [
    { name: "Banks.La", link: "/banksla" },
    { name: "Schull.io", link: "/schull-io" },
    { name: "Blue Economy", link: "/blue-economy" },
    { name: "Prepsity", link: "/prepsity" },
    { name: "Biko", link: "/biko" },
    { name: "Cloud Paddie", link: "/cloud-paddie" },
    { name: "SnitchIT", link: "/snitchit" },
    { name: "Kuhnu", link: "/kuhnu" },
    { name: "Zohbo", link: "/zohbo" },
    { name: "Geans Edge", link: "/geans-edge" },
  ];

  const servicesDropdown = [
    { name: "Cloud Computing", link: "/cloud-computing" },
    { name: "Big Data & Analytics", link: "/data-analytics" },
    { name: "Security & Compliance", link: "/security-compliance" },
    {
      name: "Software Development & Integration",
      link: "/software-development",
    },
    { name: "PMAAS", link: "/pmaas" },
    { name: "Agile Transformation", link: "/agile-transformation" },
    { name: "DevOps & Automation", link: "/devOps-automation" },
  ];

  return (
    <>
      <div className="h-[40px] w-full bg-red-600 fixed top-0 z-[999] flex items-center overflow-hidden">
        <motion.div
          className="whitespace-nowrap text-white text-sm font-medium"
          animate={{ x: ["10%", "-110%"] }}
          transition={{
            repeat: Infinity,
            duration: 50,
            ease: "linear",
          }}
        >
          Interested in building in-demand digital skills, staying current with
          the latest technology trends, and positioning yourself for greater
          employability? - Sign up for our exclusive mailing list!
        </motion.div>

        <a
          href="https://forms.gle/WfdzjRX4ZMW4BFjy5"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute right-4 bg-white text-red-600 font-semibold text-sm px-4 py-1 rounded hover:bg-gray-100"
        >
          Join Waitlist
        </a>
      </div>

      <section className="text-[#747171] w-full bg-[#f9f9f9] sticky top-[40px] z-30">
        <div className="flex justify-between items-center h-28 mx-auto lg:px-[80px] px-4">
          <NavLink to={"/"}>
            <div className="w-[163px] h-[48px]">
              <img
                src={Logo}
                className="w-full h-full object-contain"
                alt="logo"
              />
            </div>
          </NavLink>

          <ul className="hidden lg:flex items-center gap-x-5">
            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? "text-[#242323]" : "")}
                to={`/`}
              >
                Home
              </NavLink>
            </li>

            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? "text-[#242323]" : "")}
                to={`/about`}
              >
                About Us
              </NavLink>
            </li>

            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? "text-[#242323]" : "")}
                to={`/services`}
              >
                Our Services
              </NavLink>
            </li>

            {/* <div>
              <button className="uppercase md:normal-case peer inline-flex items-center">
                Our Services
                <img className="ml-1" src={Arrow} alt="schulltech" />
              </button>

              <div className="absolute hidden peer-hover:flex hover:flex flex-col bg-white py-2 text-left rounded-lg shadow-lg">
                {servicesDropdown.map((menu, index) => {
                  const { name, link } = menu;
                  return (
                    <>
                      <li
                        key={index}
                        className="text-sm border-b border-[#D1CFCF] hover:bg-gray-200"
                      >
                        <NavLink
                          to={link}
                          className={({ isActive }) =>
                            isActive ? "text-[#242323] p-4 block" : "p-4 block"
                          }
                        >
                          {name}
                        </NavLink>
                      </li>
                    </>
                  );
                })}
              </div>
            </div> */}

            {/* <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? 'text-[#242323]' : '')}
                to={`/career`}
              >
                Career
              </NavLink>
            </li> */}

            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? "text-[#242323]" : "")}
                to={`/projects`}
              >
                Our Projects
              </NavLink>
            </li>

            {/* <div>
              <button className="uppercase md:normal-case peer inline-flex items-center">
                Our Projects
                <img className="ml-1" src={Arrow} alt="schulltech" />
              </button>

              <div className="absolute hidden peer-hover:flex hover:flex flex-col bg-white py-2 text-left rounded-lg shadow-lg">
                {caseStudyDropdown.map((menu) => {
                  const { name, link } = menu;
                  return (
                    <>
                      <li
                        key={link}
                        className="text-sm border-b border-[#D1CFCF] hover:bg-gray-200"
                      >
                        <NavLink
                          to={link}
                          className={({ isActive }) =>
                            isActive ? "text-[#242323] p-4 block" : "p-4 block"
                          }
                        >
                          {name}
                        </NavLink>
                      </li>
                    </>
                  );
                })}
              </div>
            </div> */}

            <li className="p-4">
              <a href="https://schull.io" target="_blank">
                Training
              </a>
            </li>

            <li>
              <button className="bg-[#03228F] text-white w-[140px] h-[48px] ml-8 rounded-lg">
                <NavLink to={`/contact`}>Let's talk</NavLink>
              </button>
            </li>
          </ul>

          {/* MOBILE NAV */}
          <button onClick={toggleNav} className="block lg:hidden">
            {open ? <AiOutlineClose size={28} /> : <AiOutlineBars size={28} />}
          </button>

          <div
            ref={menuRef}
            className={` ease-out duration-500 ${
              open
                ? "fixed left-0 top-0 w-[75%] h-full border-r border-r-gray-200 bg-[#f9f9f9] drop-shadow-2xl"
                : "fixed left-[-100%] top-0 w-[75%] h-full border-r border-r-gray-200 bg-[#f9f9f9] drop-shadow-2xl"
            }`}
          >
            <a>
              <img className="mt-7 pl-3 w-[163px]" src={Logo} alt="" />
            </a>
            <ul className="uppercase p-4">
              <li className="" onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-[#242323] p-4" : "p-4"
                  }
                  to={`/`}
                >
                  Home
                </NavLink>
              </li>

              <li className="p-4" onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-[#242323]" : ""
                  }
                  to={`/about`}
                >
                  About Us
                </NavLink>
              </li>

              <li className="p-4" onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-[#242323]" : ""
                  }
                  to={`/services`}
                >
                  Our Services
                </NavLink>
              </li>

              {/* <div className="p-4">
                <button className="uppercase lg:normal-case peer inline-flex items-center">
                  Our Services
                  <img className="ml-1" src={Arrow} alt="schulltech" />
                </button>

                <div className="absolute hidden peer-hover:flex hover:flex flex-col bg-white py-2 text-left rounded-lg shadow-lg">
                  {servicesDropdown.map((menu, index) => {
                    const { name, link } = menu;
                    return (
                      <>
                        <li
                          onClick={toggleNav}
                          key={index}
                          className="text-sm border-b border-[#D1CFCF] hover:bg-gray-200"
                        >
                          <NavLink
                            to={link}
                            className={({ isActive }) =>
                              isActive
                                ? "text-[#242323] p-4 block"
                                : "p-4 block"
                            }
                          >
                            {name}
                          </NavLink>
                        </li>
                      </>
                    );
                  })}
                </div>
              </div> */}
              <li className="p-4" onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "text-[#242323]" : ""
                  }
                  to={`/projects`}
                >
                  Our Projects
                </NavLink>
              </li>
              {/* <li className="p-4" onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'text-[#242323]' : ''
                  }
                  to={`/career`}
                >
                  Career
                </NavLink>
              </li> */}

              {/* <div className="p-4">
                <button className="uppercase lg:normal-case peer inline-flex items-center">
                  Our Projects
                  <img className="ml-1" src={Arrow} alt="schulltech" />
                </button>

                <div className="absolute hidden peer-hover:flex hover:flex flex-col bg-white py-2 text-left rounded-lg shadow-lg">
                  {caseStudyDropdown.map((menu) => {
                    const { name, link } = menu;
                    return (
                      <>
                        <li
                          onClick={toggleNav}
                          key={link}
                          className="text-sm border-b border-[#D1CFCF] hover:bg-gray-200"
                        >
                          <NavLink
                            to={link}
                            className={({ isActive }) =>
                              isActive
                                ? "text-[#242323] p-4 block"
                                : "p-4 block"
                            }
                          >
                            {name}
                          </NavLink>
                        </li>
                      </>
                    );
                  })}
                </div>
              </div> */}

              <li className="p-4" onClick={toggleNav}>
                <a href="https://schull.io" target="_blank">
                  Training
                </a>
              </li>

              <li className="pt-4" onClick={toggleNav}>
                <button className="bg-[#03228F] text-white px-5 py-2 rounded-lg ml-2 uppercase">
                  <NavLink to={`/contact`}>Let's talk</NavLink>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default Navbar;
