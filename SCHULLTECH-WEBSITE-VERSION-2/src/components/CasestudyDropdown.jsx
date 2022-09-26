import React from 'react';
import Arrow from '../assets/Vector.svg';
import { Link } from 'react-router-dom';

function CasestudyDropdown() {
  return (
    <>
      <div>
        <button class="uppercase md:normal-case peer inline-flex items-center">
          Case Study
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
            className="text-sm p-4
              border-b border-[#D1CFCF] hover:bg-gray-200"
            to={'/biko-beta'}
          >
            Biko Beta
          </Link>

          <Link
            className="text-sm p-4
              border-b border-[#D1CFCF] hover:bg-gray-200"
            to={'/banksla'}
          >
            Banks.La
          </Link>

          <Link
            className="text-sm p-4
              border-b border-[#D1CFCF] hover:bg-gray-200"
            to={'/cloud-paddie'}
          >
            Cloud Paddie
          </Link>

          <Link className="text-sm p-4 hover:bg-gray-200" to={'/schull-io'}>
            Schull.io
          </Link>
        </div>
      </div>
    </>
  );
}

export default CasestudyDropdown;
