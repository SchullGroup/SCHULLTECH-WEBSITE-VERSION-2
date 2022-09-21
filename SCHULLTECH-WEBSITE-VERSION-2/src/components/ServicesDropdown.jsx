import React from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../assets/Vector.svg';

function ServicesDropdown() {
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
              Services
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
                <Link to={'/cloud-migration'}>Cloud Migration</Link>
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
                  Big Data & Analytics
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
                  Security & Compliance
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
                  Software Development & Integration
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
                  PMAAS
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
                  Agile Transformation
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
                  href="#"
                >
                  DevOps & Automation
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default ServicesDropdown;
