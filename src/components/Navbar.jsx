import React, { useState, useEffect, useRef } from "react";
import { AiOutlineClose, AiOutlineBars } from "react-icons/ai";
import { NavLink } from "react-router-dom";
// import Arrow from "../assets/Vector.svg";
import Logo from "../assets/logo3x.png";

const ease = "ease-[cubic-bezier(0.76,0,0.24,1)]";

// Label that rolls up on hover to reveal a second copy underneath
function RollText({ children, hoverClass = "text-accent" }) {
  return (
    <span className="relative block overflow-hidden">
      <span className={`block transition-transform duration-500 ${ease} group-hover:-translate-y-full`}>
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`absolute inset-0 block translate-y-full transition-transform duration-500 ${ease} group-hover:translate-y-0 ${hoverClass}`}
      >
        {children}
      </span>
    </span>
  );
}

function Underline({ active }) {
  return (
    <span
      className={`absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-accent transition-transform duration-500 ${ease} ${
        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
      }`}
    />
  );
}

function DesktopNavItem({ to, label }) {
  return (
    <li className="p-4">
      <NavLink
        to={to}
        className={({ isActive }) =>
          `group relative block ${isActive ? "text-[#242323]" : ""}`
        }
      >
        {({ isActive }) => (
          <>
            <RollText>{label}</RollText>
            <Underline active={isActive} />
          </>
        )}
      </NavLink>
    </li>
  );
}

// Mobile menu items slide in one after another when the menu opens
function mobileItemProps(open, index) {
  return {
    className: `transition-all duration-500 ${ease} ${
      open ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"
    }`,
    style: { transitionDelay: open ? `${200 + index * 70}ms` : "0ms" },
  };
}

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
      <div className="h-[40px] w-full bg-accent text-white fixed top-0 z-[999] flex items-center justify-center px-4">
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSdhjasOfIcQUSFM8HXzHtLSFu1Rf6cN7X3eMqywXGySQmfrpA/viewform"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-3 min-w-0 text-xs md:text-sm"
        >
          <span className="hidden sm:inline-flex items-center gap-1.5 shrink-0 rounded-full border border-white/25 px-2.5 py-0.5 font-dm text-[11px] uppercase tracking-wider text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            Newsletter
          </span>
          <span className="truncate text-white/80">
            <span className="hidden md:inline">
              Get tech insights, career tips & digital skills updates from
              Schull Technologies.
            </span>
            <span className="md:hidden">Tech insights & career tips from Schull</span>
          </span>
          <span className="inline-flex items-center gap-1 shrink-0 font-semibold">
            Join now
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </span>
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
            <DesktopNavItem to="/" label="Home" />

            <DesktopNavItem to="/about" label="About Us" />

            <DesktopNavItem to="/services" label="Our Services" />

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

            <DesktopNavItem to="/projects" label="Portfolio" />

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
              <a
                href="https://schull.io"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block"
              >
                <RollText>Training</RollText>
                <Underline />
              </a>
            </li>

            <li>
              <NavLink
                to={`/contact`}
                className="group grid place-items-center bg-[#03228F] hover:bg-[#021a6d] transition-colors text-white w-[140px] h-[48px] ml-8 rounded-lg"
              >
                <RollText hoverClass="text-white">Let's talk</RollText>
              </NavLink>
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
              <li {...mobileItemProps(open, 0)} onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    `block p-4 ${isActive ? "text-[#242323]" : ""}`
                  }
                  to={`/`}
                >
                  Home
                </NavLink>
              </li>

              <li {...mobileItemProps(open, 1)} onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    `block p-4 ${isActive ? "text-[#242323]" : ""}`
                  }
                  to={`/about`}
                >
                  About Us
                </NavLink>
              </li>

              <li {...mobileItemProps(open, 2)} onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    `block p-4 ${isActive ? "text-[#242323]" : ""}`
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
              <li {...mobileItemProps(open, 3)} onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    `block p-4 ${isActive ? "text-[#242323]" : ""}`
                  }
                  to={`/projects`}
                >
                  Portfolio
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

              <li {...mobileItemProps(open, 4)} onClick={toggleNav}>
                <a
                  className="block p-4"
                  href="https://schull.io"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Training
                </a>
              </li>

              <li {...mobileItemProps(open, 5)} onClick={toggleNav}>
                <NavLink
                  to={`/contact`}
                  className="inline-block mt-4 ml-2 bg-[#03228F] text-white px-5 py-2 rounded-lg uppercase"
                >
                  Let's talk
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default Navbar;
