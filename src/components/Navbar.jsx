import React, { useState, useEffect, useRef } from 'react';
import { AiOutlineClose, AiOutlineBars } from 'react-icons/ai';
import { NavLink } from 'react-router-dom';
import Arrow from '../assets/Vector.svg';
import Logo from '../assets/SchulltechLogo.png';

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

    document.addEventListener('mousedown', outsideClick);

    return () => {
      document.removeEventListener('mousedown', outsideClick);
    };
  });

  const casestudyDropdown = [
    { id: 1, name: 'Biko', link: '/biko' },
    { id: 2, name: 'Banks.La', link: '/banksla' },
    { id: 3, name: 'Cloud Paddie', link: '/cloud-paddie' },
    // { id: 4, name: 'Schull.io', link: '/schull-io' },
  ];

  const servicesDropdown = [
    { name: 'Cloud Computing', link: '/cloud-computing' },
    { name: 'Big Data & Analytics', link: '/data-analytics' },
    { name: 'Security & Compliance', link: '/security-compliance' },
    {
      name: 'Software Development & Integration',
      link: '/software-development',
    },
    { name: 'Agile Transformation', link: '/agile-transformation' },
    { name: 'DevOps & Automation', link: '/devOps-automation' },
  ];

  return (
    <>
      <div className="bg-[#03228F] px-4 py-3 text-white">
        <div className="flex flex-col items-center opacity-90">
          <div className="text-sm lg:text-base flex flex-col lg:flex-row items-center justify-center gap-x-6">
            <p className="text-center">
              Schull Tech Valentine Special:{' '}
              <strong className="font-bold">30% off</strong> on all website and
              custom Software development projects. Use promo code:{' '}
              <strong className="font-bold">STechlove30</strong>
            </p>

            <a
              href="https://zfrmz.com/CZTCqzAO5UHLIZQPcUxn"
              target="_blank"
              rel="noopener noreferrer"
            >
              {' '}
              <button className="my-1.5 lg:py-0 border border-white rounded-lg px-4 w-[140px] h-[48px] hover:bg-white hover:text-[#03228F]">
                Claim Offer
              </button>
            </a>
          </div>

          <p className="text-[12px] md:text-sm pt-1">
            Offer Valid from 13th to 17th February 2023
          </p>
        </div>
      </div>
      <section className="text-[#747171] w-full bg-[#f9f9f9] sticky top-0 z-30">
        <div className="flex justify-between items-center h-28 mx-auto px-4 max-w-[1280px]">
          <NavLink to={'/'}>
            <img src={Logo} alt="logo" />
          </NavLink>

          <ul className="hidden lg:flex items-center gap-x-5">
            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? 'text-[#242323]' : '')}
                to={`/`}
              >
                Home
              </NavLink>
            </li>

            <div>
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
                        className="text-sm p-4 border-b border-[#D1CFCF] hover:bg-gray-200"
                      >
                        <NavLink
                          to={link}
                          className={({ isActive }) =>
                            isActive ? 'text-[#242323]' : ''
                          }
                        >
                          {name}
                        </NavLink>
                      </li>
                    </>
                  );
                })}
              </div>
            </div>

            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? 'text-[#242323]' : '')}
                to={`/about`}
              >
                About Us
              </NavLink>
            </li>

            {/* <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? 'text-[#242323]' : '')}
                to={`/career`}
              >
                Career
              </NavLink>
            </li> */}

            <div>
              <button className="uppercase md:normal-case peer inline-flex items-center">
                Case Study
                <img className="ml-1" src={Arrow} alt="schulltech" />
              </button>

              <div className="absolute hidden peer-hover:flex hover:flex flex-col bg-white py-2 text-left rounded-lg shadow-lg">
                {casestudyDropdown.map((menu) => {
                  const { name, link, id } = menu;
                  return (
                    <>
                      <li
                        key={id}
                        className="text-sm p-4 border-b border-[#D1CFCF] hover:bg-gray-200"
                      >
                        <NavLink
                          to={link}
                          className={({ isActive }) =>
                            isActive ? 'text-[#242323]' : ''
                          }
                        >
                          {name}
                        </NavLink>
                      </li>
                    </>
                  );
                })}
              </div>
            </div>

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
            className={
              open
                ? 'fixed left-0 top-0 w-[75%] h-full border-r border-r-gray-200 bg-[#f9f9f9] ease-out duration-500'
                : 'fixed left-[-100%]'
            }
          >
            <a>
              <img className="mt-7 pl-3" src={Logo} alt="" />
            </a>
            <ul className="uppercase p-4">
              <li className="p-4" onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'text-[#242323]' : ''
                  }
                  to={`/`}
                >
                  Home
                </NavLink>
              </li>

              <div className="p-4">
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
                          className="text-sm p-4 border-b border-[#D1CFCF] hover:bg-gray-200"
                        >
                          <NavLink
                            to={link}
                            className={({ isActive }) =>
                              isActive ? 'text-[#242323]' : ''
                            }
                          >
                            {name}
                          </NavLink>
                        </li>
                      </>
                    );
                  })}
                </div>
              </div>

              <li className="p-4" onClick={toggleNav}>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'text-[#242323]' : ''
                  }
                  to={`/about`}
                >
                  About Us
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

              <div className="p-4">
                <button className="uppercase lg:normal-case peer inline-flex items-center">
                  Case Study
                  <img className="ml-1" src={Arrow} alt="schulltech" />
                </button>

                <div className="absolute hidden peer-hover:flex hover:flex flex-col bg-white py-2 text-left rounded-lg shadow-lg">
                  {casestudyDropdown.map((menu) => {
                    const { name, link, id } = menu;
                    return (
                      <>
                        <li
                          onClick={toggleNav}
                          key={id}
                          className="text-sm p-4 border-b border-[#D1CFCF] hover:bg-gray-200"
                        >
                          <NavLink
                            to={link}
                            className={({ isActive }) =>
                              isActive ? 'text-[#242323]' : ''
                            }
                          >
                            {name}
                          </NavLink>
                        </li>
                      </>
                    );
                  })}
                </div>
              </div>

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
