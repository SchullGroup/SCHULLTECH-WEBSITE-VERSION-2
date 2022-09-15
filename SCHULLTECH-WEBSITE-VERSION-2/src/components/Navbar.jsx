import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from '../assets/SchulltechLogo.png';
import { AiOutlineClose, AiOutlineBars } from 'react-icons/ai';

function Navbar() {
  const [nav, setNav] = useState(true);

  const toggleNav = () => {
    setNav(!nav);
  };
  return (
    <>
      <section className="text-[#747171] w-full bg-[#f9f9f9]">
        <div className="flex justify-between items-center h-24 mx-auto px-4 max-w-[1280px]">
          <a href="">
            <img src={Logo} alt="" />
          </a>
          <ul className="hidden md:flex items-center">
            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? 'text-[#242323]' : '')}
                to={`/`}
              >
                Home
              </NavLink>
            </li>
            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? 'text-[#242323]' : '')}
                to={`/about`}
              >
                About
              </NavLink>
            </li>
            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? 'text-[#242323]' : '')}
                to={`/training`}
              >
                Training
              </NavLink>
            </li>
            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? 'text-[#242323]' : '')}
                to={`/career`}
              >
                Career
              </NavLink>
            </li>
            <li className="p-4">
              <NavLink
                className={({ isActive }) => (isActive ? 'text-[#242323]' : '')}
                to={`/services`}
              >
                Services
              </NavLink>
            </li>

            <button className="bg-[#03228F] text-white w-[140px] h-[48px] ml-8 rounded-lg">
              <NavLink to={`/contact`}>Contact</NavLink>
            </button>
          </ul>

          <button onClick={toggleNav} className="block md:hidden">
            {!nav ? <AiOutlineClose size={28} /> : <AiOutlineBars size={28} />}
          </button>

          <div
            className={
              !nav
                ? 'fixed left-0 top-0 w-[75%] h-full border-r border-r-gray-200 bg-[#f9f9f9] ease-out duration-500'
                : 'fixed left-[-100%]'
            }
          >
            <a>
              <img className="mt-7 pl-3" src={Logo} alt="" />
            </a>
            <ul className="uppercase p-4">
              <li className="p-4">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'text-[#242323]' : ''
                  }
                  to={`/`}
                >
                  Home
                </NavLink>
              </li>
              <li className="p-4">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'text-[#242323]' : ''
                  }
                  to={`/about`}
                >
                  About
                </NavLink>
              </li>
              <li className="p-4">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'text-[#242323]' : ''
                  }
                  to={`/training`}
                >
                  Training
                </NavLink>
              </li>
              <li className="p-4">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'text-[#242323]' : ''
                  }
                  to={`/career`}
                >
                  Career
                </NavLink>
              </li>
              <li className="p-4">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'text-[#242323]' : ''
                  }
                  to={`/services`}
                >
                  Services
                </NavLink>
              </li>
              <button className="bg-[#03228F] text-white w-[100px] h-[38px] rounded-lg ml-2 uppercase">
                <NavLink to={`/contact`}>Contact</NavLink>
              </button>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default Navbar;
