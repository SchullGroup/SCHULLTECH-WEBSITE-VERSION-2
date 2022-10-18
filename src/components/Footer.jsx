import React from 'react';
import { NavLink } from 'react-router-dom';
import Logo from '../assets/SchulltechLogo.png';
import { handleRefresh } from '../RefreshPage';

function Footer() {
  return (
    <>
      <section
        style={{ backgroundColor: 'rgba(205, 211, 233, 0.5)' }}
        className="w-full px-4"
      >
        <div className="text-[#595959] max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-8 py-16 ">
          <div className="lg:pt-16">
            <img src={Logo} alt="schulltech" />
            <p className=" text-sm mt-4 pt-2">
              We pride ourselves in being the digital business transformation
              partner of choice, utilizing human-centered design and
              customer-focused approach to bring about the disruptive power of
              technology that will help our partners improve their operational
              effectiveness through digital transformation.
            </p>
          </div>
          <div className="lg:pt-16 lg:pl-20">
            <h6 className="text-lg font-bold">IT Service</h6>
            <ul className="pt-4">
              <li className="py-2 text-sm">
                <NavLink onClick={handleRefresh} to={'/cloud-migration'}>
                  Cloud Computing
                </NavLink>
              </li>
              <li className="py-2 text-sm">
                <NavLink onClick={handleRefresh} to={'/software-development'}>
                  Software Development
                </NavLink>
              </li>
              <li className="py-2 text-sm">
                <NavLink onClick={handleRefresh} to={'/agile-transformation'}>
                  Agile Transformation
                </NavLink>
              </li>
              <li className="py-2 text-sm">Data Intelligence & Engineering</li>
              <li className="py-2 text-sm">Blockchain Technologies</li>
              <li className="py-2 text-sm">Cybersecurity</li>
            </ul>
          </div>
          <div className="lg:pt-16 lg:pl-20">
            <h6 className="text-lg font-bold">Company</h6>
            <ul className="pt-4">
              <li className="py-2 text-sm">
                <NavLink onClick={handleRefresh} to={'/about'}>
                  About
                </NavLink>
              </li>
              <li className="py-2 text-sm">
                <NavLink onClick={handleRefresh} to={'/services'}>
                  Services
                </NavLink>
              </li>
              <li className="py-2 text-sm">
                <NavLink onClick={handleRefresh} to={'/career'}>
                  Career
                </NavLink>
              </li>
            </ul>
          </div>
          <div>
            <h6 className="lg:pt-16 text-lg font-bold">Connect</h6>
            <ul className="pt-4">
              <li className="py-2 text-sm ">
                2nd Floor, 42 Montegomery <br />
                Road, Yaba, Lagos, Nigeria
              </li>
              <li className="py-2 text-sm">+234 (814) 500 0081</li>
              <li className="py-2 text-sm">admin@schulltech.com</li>
              <li className="py-2 text-sm">Opening Hour: 10:00am - 6:00pm</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default Footer;
