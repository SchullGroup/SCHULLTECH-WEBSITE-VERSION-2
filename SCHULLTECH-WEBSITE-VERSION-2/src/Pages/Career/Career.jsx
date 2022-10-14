import React from 'react';
import { Link } from 'react-router-dom';
import BGImage from '../../assets/Group7203.png';
import MobileBG from '../../assets/Rectangle56a.svg';

function Career() {
  const jobs = [
    {
      title: 'Senior Devops Engineers',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      link: '/senior-devOps-engineer',
    },
    {
      title: 'Technical Support Specialist',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      link: '/techinical-support-specialist',
    },
    {
      title: 'Product Design (Internship)',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      link: '/product-design-intern',
    },
    {
      title: 'Project Manager',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      link: '/project-manager',
    },
  ];
  return (
    <>
      <section className="w-full max-w-[1280px] mx-auto px-4 py-16">
        <div
          className="hidden md:block"
          style={{
            backgroundImage: `url(${BGImage})`,
            height: '382px',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            width: '100%',
          }}
        ></div>
        <div className="md:hidden mx-auto">
          <img className="mx-auto" src={MobileBG} alt="schulltech" />
        </div>

        <div className="py-16 ">
          <h2 className="text-[#03228F] font-bold lg:text-3xl text-2xl md:pt-8">
            Current Job Opening
          </h2>
          <p className="text-[#373737] pt-4">
            Explore our current job opportunities and professionals. Find tech
            jobs, and more across top companies now.
          </p>
        </div>

        {jobs.map((job) => {
          const { title, desc, link } = job;
          return (
            <>
              <div className="bg-white rounded-lg shadow-lg mb-8">
                <div className="p-4 md:p-6 py-8">
                  <h1 className="lg:text-2xl text-xl font-semibold text-[#373737]">
                    {title}
                  </h1>
                  <div className="pt-4 grid lg:grid-cols-7">
                    <div className="col-span-6">
                      <p className="text-[#747171] leading-7">{desc}</p>
                    </div>

                    <div>
                      <Link to={link}>
                        <button className="text-white bg-[#03228F] w-[140px] rounded-md text-sm my-4 md:mx-0 py-3 ">
                          Apply Now
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </>
          );
        })}
      </section>
    </>
  );
}

export default Career;
