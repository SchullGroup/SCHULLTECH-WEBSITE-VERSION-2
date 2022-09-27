import React from 'react';
import { Link } from 'react-router-dom';
import Arrow from '../assets/Vector.svg';

function ServicesDropdown() {
  return (
    <>
      <div>
        <button className="uppercase md:normal-case peer inline-flex items-center">
          Services
          <img className="ml-1" src={Arrow} alt="schulltech" />
        </button>

        <div
          className="absolute
          hidden
          peer-hover:flex 
          hover:flex flex-col
          bg-white
          py-2
          text-left
          rounded-lg
          shadow-lg"
        >
          <Link
            className="text-sm p-4 border-b border-[#D1CFCF] hover:bg-gray-200"
            to={'/cloud-migration'}
          >
            Cloud Migration
          </Link>

          <Link
            className="text-sm p-4 border-b border-[#D1CFCF] hover:bg-gray-200"
            to={'/data-analytics'}
          >
            Big Data & Analytics
          </Link>

          <Link
            className="text-sm p-4 border-b border-[#D1CFCF] hover:bg-gray-200"
            to={'/security-compliance'}
          >
            Security & Compliance
          </Link>

          <Link
            className="text-sm p-4 border-b border-[#D1CFCF] hover:bg-gray-200"
            to={'/software-development'}
          >
            Software Development & Integration
          </Link>

          <Link
            className="text-sm p-4 border-b border-[#D1CFCF] hover:bg-gray-200"
            to={'/agile-transformation'}
          >
            Agile Transformation
          </Link>

          <Link
            className="text-sm p-4 border-b hover:bg-gray-200"
            to={'/devOps-automation'}
          >
            DevOps & Automation
          </Link>
        </div>
      </div>
    </>
  );
}

export default ServicesDropdown;
