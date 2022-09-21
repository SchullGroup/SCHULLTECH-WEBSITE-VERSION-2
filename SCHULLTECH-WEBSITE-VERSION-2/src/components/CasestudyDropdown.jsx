import React from 'react';
import Arrow from '../assets/Vector.svg';
import { NavLink } from 'react-router-dom';

function CasestudyDropdown() {
  return (
    <>
      <div className="flex justify-center">
        <div>
          <div className="dropdown relative">
            <button
              className="inline-flex items-center"
              type="button"
              id="dropdownMenuButton1"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Case Study
              <img className="ml-1" src={Arrow} alt="" />
            </button>
            <ul
              className="
          dropdown-menu
          min-w-max
          absolute
          hidden
          bg-white
          text-base
          z-50
          float-left
          py-2
          list-none
          text-left
          rounded-lg
          shadow-lg
          mt-1
          hidden
          m-0
          bg-clip-padding
          border-none
        "
              aria-labelledby="dropdownMenuButton1"
            >
              <li
                className="dropdown-item
              text-sm
              p-4
              border-b border-[#D1CFCF]
              font-normal
              block
              w-full
              whitespace-nowrap
              bg-transparent
              text-gray-700
              hover:bg-gray-100"
              >
                <NavLink to={'/'}>Biko Beta</NavLink>
              </li>
              <li>
                <a
                  className="
              dropdown-item
              text-sm
              p-4
              border-b border-[#D1CFCF]
              font-normal
              block
              w-full
              whitespace-nowrap
              bg-transparent
              text-gray-700
              hover:bg-gray-100
            "
                  href="/about"
                >
                  Banks.La
                </a>
              </li>
              <li>
                <a
                  className="
              dropdown-item
              text-sm
              p-4
              border-b border-[#D1CFCF]
              font-normal
              block
              w-full
              whitespace-nowrap
              bg-transparent
              text-gray-700
              hover:bg-gray-100
            "
                  href="#"
                >
                  Schull.io
                </a>
              </li>
              <li>
                <a
                  className="
              dropdown-item
              text-sm
              p-4
              font-normal
              block
              w-full
              whitespace-nowrap
              bg-transparent
              text-gray-700
              hover:bg-gray-100
            "
                  href="cloud-migration"
                >
                  Cloud Paddie
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default CasestudyDropdown;
